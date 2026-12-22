"""Train channel-specific late-delivery probability models on DataCo Smart Supply Chain.

Dataset (download separately from Kaggle):
https://www.kaggle.com/datasets/shashwatwork/dataco-smart-supply-chain-for-big-data-analysis/data

Leakage controls:
- Strict chronological train/test split (earlier 75% order dates train, latest 25% test).
- Excludes post-shipment fields (real shipping days, delivery status, shipping date).
- Outputs per-shipping-mode late probability, Brier score, and delay distribution stats.
"""

import argparse
import zipfile
import json
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import brier_score_loss, roc_auc_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--csv", required=True, help="Path to DataCoSupplyChainDataset.csv")
    parser.add_argument("--out", default="results/dataco_channel_delay_stats.json")
    args = parser.parse_args()

    if zipfile.is_zipfile(args.csv):
        with zipfile.ZipFile(args.csv) as z, z.open("DataCoSupplyChainDataset.csv") as f:
            df = pd.read_csv(f, encoding="latin1", low_memory=False)
    else:
        df = pd.read_csv(args.csv, encoding="latin1", low_memory=False)
    df["order_dt"] = pd.to_datetime(df["order date (DateOrders)"], errors="coerce")
    df = df.dropna(subset=["order_dt", "Late_delivery_risk", "Shipping Mode"]).copy()
    df = df.sort_values("order_dt").reset_index(drop=True)

    # Pre-shipment features only (no target leakage)
    cat_cols = ["Shipping Mode", "Market", "Order Region", "Customer Segment", "Type"]
    num_cols = ["Days for shipment (scheduled)", "Order Item Quantity", "Sales", "Order Item Discount Rate"]
    for c in num_cols:
        df[c] = pd.to_numeric(df[c], errors="coerce").fillna(0.0)

    df["order_month"] = df["order_dt"].dt.month
    df["order_dow"] = df["order_dt"].dt.day_of_week
    num_cols = num_cols + ["order_month", "order_dow"]

    split_idx = int(len(df) * 0.75)
    cutoff = df.iloc[split_idx]["order_dt"]
    raw_count = len(df)
    # Completed shipments only. Use a calendar buffer and never split an order.
    df = df[df["Delivery Status"] != "Shipping canceled"].copy()
    df["gap"] = df["Days for shipping (real)"] - df["Days for shipment (scheduled)"]
    assert ((df["gap"] > 0) == df["Late_delivery_risk"]).all()
    train = df[df.order_dt < cutoff - pd.Timedelta(days=8)].copy()
    test = df[df.order_dt >= cutoff].copy()
    assert set(train["Order Id"]).isdisjoint(test["Order Id"])
    assert (train.order_dt + pd.to_timedelta(train["Days for shipping (real)"], unit="D") < cutoff).all()

    pre = ColumnTransformer([
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
        ("num", StandardScaler(), num_cols),
    ])
    model = Pipeline([
        ("pre", pre),
        ("clf", LogisticRegression(max_iter=500, solver="lbfgs")),
    ])

    y_train = train["Late_delivery_risk"].astype(int)
    y_test = test["Late_delivery_risk"].astype(int)
    model.fit(train[cat_cols + num_cols], y_train)
    probs = model.predict_proba(test[cat_cols + num_cols])[:, 1]
    test["pred_late_prob"] = probs

    baseline_prob = float(y_train.mean())
    baseline_brier = brier_score_loss(y_test, np.full(len(y_test), baseline_prob))
    model_brier = brier_score_loss(y_test, probs)
    model_auc = roc_auc_score(y_test, probs)

    by_mode = {}
    mode_rate = train.groupby("Shipping Mode").Late_delivery_risk.mean()
    mode_brier = brier_score_loss(y_test, test["Shipping Mode"].map(mode_rate))
    for mode, g in test.groupby("Shipping Mode"):
        delay_days = (
            pd.to_numeric(g["Days for shipping (real)"], errors="coerce")
            - pd.to_numeric(g["Days for shipment (scheduled)"], errors="coerce")
        ).dropna()
        by_mode[str(mode)] = {
            "n_test": int(len(g)),
            "train_delay_mix": train.loc[train["Shipping Mode"] == mode, "gap"].clip(0,3).value_counts(normalize=True).reindex(range(4),fill_value=0).tolist(),
            "actual_late_rate": round(float(g["Late_delivery_risk"].mean()), 4),
            "mean_pred_late_prob": round(float(g["pred_late_prob"].mean()), 4),
            "delay_days_p50": float(np.percentile(delay_days, 50)),
            "delay_days_p90": float(np.percentile(delay_days, 90)),
        }

    summary = {
        "raw": raw_count, "canceled": raw_count-len(df), "cutoff": str(cutoff),
        "mode_brier": round(float(mode_brier),6), "observed": float(y_test.mean()), "predicted":float(probs.mean()),
        "n_train": int(len(train)),
        "n_test": int(len(test)),
        "baseline_brier": round(float(baseline_brier), 5),
        "model_brier": round(float(model_brier), 5),
        "model_roc_auc": round(float(model_auc), 4),
        "by_shipping_mode": by_mode,
    }

    from linked import evaluate
    train["pred_late_prob"] = model.predict_proba(train[cat_cols + num_cols])[:,1]
    summary["linked"] = evaluate(train,test)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()