"""Run all reproducible experiments and write JSON summaries to results/."""

import json
from pathlib import Path
from dp_model import verify_three_paths, solve_policy, evaluate_misestimated_p

ROOT = Path(__file__).resolve().parent
RESULTS = ROOT / "results"
RESULTS.mkdir(exist_ok=True)


def main() -> None:
    out = {
        "three_paths": verify_three_paths(),
        "strategies_by_p": {},
        "ratio_comparison_p05": {},
        "ml_regret": [],
    }

    for p in (0.05, 0.15, 0.20):
        out["strategies_by_p"][str(p)] = {
            "full": solve_policy(p=p, allow_advance=True, allow_prebuy=True),
            "no_advance": solve_policy(p=p, allow_advance=False, allow_prebuy=True),
            "no_prebuy": solve_policy(p=p, allow_advance=True, allow_prebuy=False),
            "wait_only": solve_policy(p=p, allow_advance=False, allow_prebuy=False),
        }
    out["strategies_by_p"]["0.05"]["full_no_same_day_shift"] = solve_policy(
        p=0.05, allow_advance=True, allow_prebuy=True, same_day_shift=False
    )

    out["ratio_comparison_p05"] = {
        "A100_B100": solve_policy(p=0.05, qA=100, qB=100),
        "A100_B200": solve_policy(p=0.05, qA=100, qB=200),
        "A200_B100_whole": solve_policy(p=0.05, qA=200, qB=100, split_advance_qty=None),
        "A200_B100_split100": solve_policy(p=0.05, qA=200, qB=100, split_advance_qty=100),
    }

    for true_p in (0.05, 0.10, 0.15, 0.20):
        oracle = evaluate_misestimated_p(true_p, true_p)
        over_p = round(min(0.40, true_p * 1.87), 4)
        under_p = round(max(0.01, true_p * 0.50), 4)
        over_cost = evaluate_misestimated_p(true_p, over_p)
        under_cost = evaluate_misestimated_p(true_p, under_p)
        fixed5_cost = evaluate_misestimated_p(true_p, 0.05)
        out["ml_regret"].append({
            "true_p": true_p,
            "oracle_cost": oracle,
            "over_est_p": over_p,
            "over_regret": round(over_cost - oracle, 2),
            "under_est_p": under_p,
            "under_regret": round(under_cost - oracle, 2),
            "fixed_5_regret": round(fixed5_cost - oracle, 2),
        })

    # Replay only training-period delay distributions; no test-set feedback.
    metrics = RESULTS / "dataco_channel_delay_stats.json"
    if metrics.exists():
        ml = json.loads(metrics.read_text(encoding="utf-8"))
        out["channel_scenarios"] = {
            mode: solve_policy(delay_mix=row["train_delay_mix"])
            for mode, row in ml["by_shipping_mode"].items()
        }
        bundle = {"ml": ml, "sim": out}
        (ROOT / "report.js").write_text(
            "const report = " + json.dumps(bundle, ensure_ascii=False, indent=2) + ";\n",
            encoding="utf-8")
    out_file = RESULTS / "experiment_summary.json"
    out_file.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved: {out_file}")


if __name__ == "__main__":
    main()