const report = {
  "ml": {
    "raw": 180519,
    "canceled": 7754,
    "cutoff": "2017-03-01 08:42:00",
    "mode_brier": 0.188596,
    "observed": 0.5718128899093207,
    "predicted": 0.5730102457363703,
    "n_train": 128271,
    "n_test": 43119,
    "baseline_brier": 0.24485,
    "model_brier": 0.18861,
    "model_roc_auc": 0.7447,
    "by_shipping_mode": {
      "First Class": {
        "n_test": 6577,
        "train_delay_mix": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "actual_late_rate": 1.0,
        "mean_pred_late_prob": 0.9997,
        "delay_days_p50": 1.0,
        "delay_days_p90": 1.0
      },
      "Same Day": {
        "n_test": 2293,
        "train_delay_mix": [
          0.5367775831873906,
          0.46322241681260945,
          0.0,
          0.0
        ],
        "actual_late_rate": 0.5329,
        "mean_pred_late_prob": 0.4647,
        "delay_days_p50": 1.0,
        "delay_days_p90": 1.0
      },
      "Second Class": {
        "n_test": 8425,
        "train_delay_mix": [
          0.19951406038397196,
          0.2006293316338724,
          0.19867760694654665,
          0.401179001035609
        ],
        "actual_late_rate": 0.793,
        "mean_pred_late_prob": 0.8011,
        "delay_days_p50": 2.0,
        "delay_days_p90": 4.0
      },
      "Standard Class": {
        "n_test": 25824,
        "train_delay_mix": [
          0.6011708744968899,
          0.19499764779676965,
          0.2038314777063405,
          0.0
        ],
        "actual_late_rate": 0.3941,
        "mean_pred_late_prob": 0.3995,
        "delay_days_p50": 0.0,
        "delay_days_p90": 2.0
      }
    },
    "linked": {
      "quantity_cases": {
        "100_100_100": [
          {
            "method": "pooled",
            "day0_pre": 0,
            "planned": 37420.83,
            "cost": 37420.83,
            "qty_pct": 81.585,
            "full_pct": 81.585,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 0,
            "planned": 37383.52,
            "cost": 37402.62,
            "qty_pct": 82.043,
            "full_pct": 82.043,
            "expedite": 0.979,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 0,
            "planned": 37367.57,
            "cost": 37400.63,
            "qty_pct": 84.814,
            "full_pct": 84.814,
            "expedite": 5.569,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              }
            ]
          }
        ],
        "200_100_200": [
          {
            "method": "pooled",
            "day0_pre": 100,
            "planned": 40085.73,
            "cost": 40085.73,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 100,
            "planned": 40085.73,
            "cost": 40085.73,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 100,
            "planned": 40085.73,
            "cost": 40085.73,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          }
        ],
        "200_100_100": [
          {
            "method": "pooled",
            "day0_pre": 0,
            "planned": 37420.83,
            "cost": 37420.83,
            "qty_pct": 81.585,
            "full_pct": 81.585,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 0,
            "planned": 37383.52,
            "cost": 37402.62,
            "qty_pct": 82.043,
            "full_pct": 82.043,
            "expedite": 0.979,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 0,
            "planned": 37367.57,
            "cost": 37400.63,
            "qty_pct": 84.814,
            "full_pct": 84.814,
            "expedite": 5.569,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              }
            ]
          }
        ],
        "100_200_100": [
          {
            "method": "pooled",
            "day0_pre": 100,
            "planned": 77506.56,
            "cost": 77506.56,
            "qty_pct": 90.793,
            "full_pct": 81.585,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 100,
            "planned": 77469.25,
            "cost": 77488.34,
            "qty_pct": 91.021,
            "full_pct": 82.043,
            "expedite": 0.979,
            "fixed_day4_expedite": 5.318,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 5.318
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 5.318
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 100,
            "planned": 77453.3,
            "cost": 77486.35,
            "qty_pct": 92.407,
            "full_pct": 84.814,
            "expedite": 5.569,
            "fixed_day4_expedite": 30.244,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 30.244
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 30.244
              }
            ]
          }
        ]
      },
      "policies": {
        "0.025": [
          {
            "method": "pooled",
            "day0_pre": 0,
            "planned": 51415.06,
            "cost": 51415.06,
            "qty_pct": 39.852,
            "full_pct": 0.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 0,
            "planned": 51280.74,
            "cost": 51349.49,
            "qty_pct": 41.346,
            "full_pct": 2.484,
            "expedite": 6.397,
            "fixed_day4_expedite": 5.318,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 5.318
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 10.636
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 10.636
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 0,
            "planned": 51223.32,
            "cost": 51342.33,
            "qty_pct": 50.399,
            "full_pct": 17.535,
            "expedite": 36.383,
            "fixed_day4_expedite": 30.244,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 2,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 3,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 4,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 5,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 6,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 7,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 30.244
              },
              {
                "day": 8,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 60.488
              },
              {
                "day": 9,
                "original": 10,
                "pre": 0,
                "arrival": 0,
                "avg_exp": 60.488
              }
            ]
          }
        ],
        "0.05": [
          {
            "method": "pooled",
            "day0_pre": 100,
            "planned": 77506.56,
            "cost": 77506.56,
            "qty_pct": 90.793,
            "full_pct": 81.585,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 100,
            "planned": 77469.25,
            "cost": 77488.34,
            "qty_pct": 91.021,
            "full_pct": 82.043,
            "expedite": 0.979,
            "fixed_day4_expedite": 5.318,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 5.318
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 5.318
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 100,
            "planned": 77453.3,
            "cost": 77486.35,
            "qty_pct": 92.407,
            "full_pct": 84.814,
            "expedite": 5.569,
            "fixed_day4_expedite": 30.244,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 30.244
              },
              {
                "day": 9,
                "original": 10,
                "pre": 100,
                "arrival": 3,
                "avg_exp": 30.244
              }
            ]
          }
        ],
        "0.15": [
          {
            "method": "pooled",
            "day0_pre": 200,
            "planned": 124443.66,
            "cost": 124443.66,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 200,
            "planned": 124443.66,
            "cost": 124443.66,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 5.318,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 200,
            "planned": 124443.66,
            "cost": 124443.66,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 30.244,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          }
        ],
        "0.2": [
          {
            "method": "pooled",
            "day0_pre": 200,
            "planned": 135239.92,
            "cost": 135239.92,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 0.0,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "channel",
            "day0_pre": 200,
            "planned": 135239.92,
            "cost": 135239.92,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 5.318,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          },
          {
            "method": "logistic",
            "day0_pre": 200,
            "planned": 135239.92,
            "cost": 135239.92,
            "qty_pct": 100.0,
            "full_pct": 100.0,
            "expedite": 0.0,
            "fixed_day4_expedite": 30.244,
            "schedule": [
              {
                "day": 1,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 2,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 3,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 4,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 5,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 6,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 7,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 8,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              },
              {
                "day": 9,
                "original": 10,
                "pre": 200,
                "arrival": 3,
                "avg_exp": 0.0
              }
            ]
          }
        ]
      },
      "day4_unprepared_positive": {
        "First Class": {
          "pooled": 0,
          "channel": 0,
          "logistic": 0
        },
        "Same Day": {
          "pooled": 0,
          "channel": 2293,
          "logistic": 2293
        },
        "Second Class": {
          "pooled": 0,
          "channel": 0,
          "logistic": 0
        },
        "Standard Class": {
          "pooled": 0,
          "channel": 0,
          "logistic": 10748
        }
      },
      "coarse_grid": {
        "method": "logistic",
        "day0_pre": 100,
        "planned": 77452.34,
        "cost": 77490.21,
        "qty_pct": 92.161,
        "full_pct": 84.321,
        "expedite": 4.751,
        "fixed_day4_expedite": 25.801,
        "schedule": [
          {
            "day": 1,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 2,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 3,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 4,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 5,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 6,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 7,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 8,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 25.801
          },
          {
            "day": 9,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 25.801
          }
        ]
      },
      "fine_grid": {
        "method": "logistic",
        "day0_pre": 100,
        "planned": 77453.3,
        "cost": 77485.83,
        "qty_pct": 92.463,
        "full_pct": 84.926,
        "expedite": 5.748,
        "fixed_day4_expedite": 31.216,
        "schedule": [
          {
            "day": 1,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 2,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 3,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 4,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 5,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 6,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 7,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 0.0
          },
          {
            "day": 8,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 31.216
          },
          {
            "day": 9,
            "original": 10,
            "pre": 100,
            "arrival": 3,
            "avg_exp": 31.216
          }
        ]
      }
    }
  },
  "sim": {
    "three_paths": {
      "with_guarantee": [
        {
          "name": "接140晚到",
          "on_time_B": 60,
          "on_time_pct": 30.0,
          "backlog_unit_days": 280,
          "ship_log": [
            [
              6,
              60
            ],
            [
              8,
              140
            ]
          ]
        },
        {
          "name": "接80准时并转普通60",
          "on_time_B": 180,
          "on_time_pct": 90.0,
          "backlog_unit_days": 20,
          "ship_log": [
            [
              6,
              180
            ],
            [
              7,
              20
            ]
          ]
        },
        {
          "name": "全拒并同日转普通140",
          "on_time_B": 100,
          "on_time_pct": 50.0,
          "backlog_unit_days": 100,
          "ship_log": [
            [
              6,
              100
            ],
            [
              7,
              100
            ]
          ]
        }
      ],
      "without_guarantee": [
        {
          "name": "接140晚到(保守)",
          "on_time_B": 60,
          "on_time_pct": 30.0,
          "backlog_unit_days": 280,
          "ship_log": [
            [
              6,
              60
            ],
            [
              8,
              140
            ]
          ]
        },
        {
          "name": "接80准时(保守)",
          "on_time_B": 140,
          "on_time_pct": 70.0,
          "backlog_unit_days": 60,
          "ship_log": [
            [
              6,
              140
            ],
            [
              7,
              60
            ]
          ]
        },
        {
          "name": "全拒转普通(保守)",
          "on_time_B": 60,
          "on_time_pct": 30.0,
          "backlog_unit_days": 140,
          "ship_log": [
            [
              6,
              60
            ],
            [
              7,
              140
            ]
          ]
        }
      ]
    },
    "strategies_by_p": {
      "0.05": {
        "full": {
          "p": 0.05,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.3698,
          "exp_cost": 76801.85,
          "cond_B_backlog_unit_days": 10.5,
          "cond_B_on_time_qty_pct": 96.13,
          "cond_B_full_on_time_pct": 90.79,
          "day0_action": "pre=100@0",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        },
        "no_advance": {
          "p": 0.05,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.3698,
          "exp_cost": 80171.45,
          "cond_B_backlog_unit_days": 0.0,
          "cond_B_on_time_qty_pct": 100.0,
          "cond_B_full_on_time_pct": 100.0,
          "day0_action": "pre=200@0",
          "day4_if_unprepared": "keep,exp=200,reg=0"
        },
        "no_prebuy": {
          "p": 0.05,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.3698,
          "exp_cost": 88229.23,
          "cond_B_backlog_unit_days": 66.76,
          "cond_B_on_time_qty_pct": 75.5,
          "cond_B_full_on_time_pct": 50.0,
          "day0_action": "wait",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        },
        "wait_only": {
          "p": 0.05,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.3698,
          "exp_cost": 102605.79,
          "cond_B_backlog_unit_days": 110.0,
          "cond_B_on_time_qty_pct": 60.0,
          "cond_B_full_on_time_pct": 50.0,
          "day0_action": "wait",
          "day4_if_unprepared": "keep,exp=200,reg=0"
        },
        "full_no_same_day_shift": {
          "p": 0.05,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.3698,
          "exp_cost": 77506.56,
          "cond_B_backlog_unit_days": 18.41,
          "cond_B_on_time_qty_pct": 90.79,
          "cond_B_full_on_time_pct": 81.59,
          "day0_action": "pre=100@0",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        }
      },
      "0.15": {
        "full": {
          "p": 0.15,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.7684,
          "exp_cost": 124443.66,
          "cond_B_backlog_unit_days": 0.0,
          "cond_B_on_time_qty_pct": 100.0,
          "cond_B_full_on_time_pct": 100.0,
          "day0_action": "pre=200@0",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        },
        "no_advance": {
          "p": 0.15,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.7684,
          "exp_cost": 124443.66,
          "cond_B_backlog_unit_days": 0.0,
          "cond_B_on_time_qty_pct": 100.0,
          "cond_B_full_on_time_pct": 100.0,
          "day0_action": "pre=200@0",
          "day4_if_unprepared": "keep,exp=200,reg=0"
        },
        "no_prebuy": {
          "p": 0.15,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.7684,
          "exp_cost": 180864.14,
          "cond_B_backlog_unit_days": 63.14,
          "cond_B_on_time_qty_pct": 76.8,
          "cond_B_full_on_time_pct": 50.0,
          "day0_action": "wait",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        },
        "wait_only": {
          "p": 0.15,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.7684,
          "exp_cost": 213226.3,
          "cond_B_backlog_unit_days": 110.0,
          "cond_B_on_time_qty_pct": 60.0,
          "cond_B_full_on_time_pct": 50.0,
          "day0_action": "wait",
          "day4_if_unprepared": "keep,exp=200,reg=0"
        }
      },
      "0.2": {
        "full": {
          "p": 0.2,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.8658,
          "exp_cost": 135239.92,
          "cond_B_backlog_unit_days": 0.0,
          "cond_B_on_time_qty_pct": 100.0,
          "cond_B_full_on_time_pct": 100.0,
          "day0_action": "pre=200@0",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        },
        "no_advance": {
          "p": 0.2,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.8658,
          "exp_cost": 135239.92,
          "cond_B_backlog_unit_days": 0.0,
          "cond_B_on_time_qty_pct": 100.0,
          "cond_B_full_on_time_pct": 100.0,
          "day0_action": "pre=200@0",
          "day4_if_unprepared": "keep,exp=200,reg=0"
        },
        "no_prebuy": {
          "p": 0.2,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.8658,
          "exp_cost": 202622.37,
          "cond_B_backlog_unit_days": 61.62,
          "cond_B_on_time_qty_pct": 77.34,
          "cond_B_full_on_time_pct": 50.0,
          "day0_action": "wait",
          "day4_if_unprepared": "adv@4,exp=100,reg=100"
        },
        "wait_only": {
          "p": 0.2,
          "qA": 100,
          "qB": 200,
          "p_any_B": 0.8658,
          "exp_cost": 240254.58,
          "cond_B_backlog_unit_days": 110.0,
          "cond_B_on_time_qty_pct": 60.0,
          "cond_B_full_on_time_pct": 50.0,
          "day0_action": "wait",
          "day4_if_unprepared": "keep,exp=200,reg=0"
        }
      }
    },
    "ratio_comparison_p05": {
      "A100_B100": {
        "p": 0.05,
        "qA": 100,
        "qB": 100,
        "p_any_B": 0.3698,
        "exp_cost": 36716.12,
        "cond_B_backlog_unit_days": 10.5,
        "cond_B_on_time_qty_pct": 92.27,
        "cond_B_full_on_time_pct": 90.79,
        "day0_action": "wait",
        "day4_if_unprepared": "adv@4,exp=0,reg=100"
      },
      "A100_B200": {
        "p": 0.05,
        "qA": 100,
        "qB": 200,
        "p_any_B": 0.3698,
        "exp_cost": 76801.85,
        "cond_B_backlog_unit_days": 10.5,
        "cond_B_on_time_qty_pct": 96.13,
        "cond_B_full_on_time_pct": 90.79,
        "day0_action": "pre=100@0",
        "day4_if_unprepared": "adv@4,exp=100,reg=100"
      },
      "A200_B100_whole": {
        "p": 0.05,
        "qA": 200,
        "qB": 100,
        "p_any_B": 0.3698,
        "exp_cost": 40085.73,
        "cond_B_backlog_unit_days": 0.0,
        "cond_B_on_time_qty_pct": 100.0,
        "cond_B_full_on_time_pct": 100.0,
        "day0_action": "pre=100@0",
        "day4_if_unprepared": "adv@4,exp=0,reg=100"
      },
      "A200_B100_split100": {
        "p": 0.05,
        "qA": 200,
        "qB": 100,
        "p_any_B": 0.3698,
        "exp_cost": 36716.12,
        "cond_B_backlog_unit_days": 10.5,
        "cond_B_on_time_qty_pct": 92.27,
        "cond_B_full_on_time_pct": 90.79,
        "day0_action": "wait",
        "day4_if_unprepared": "adv@4,exp=0,reg=100"
      }
    },
    "ml_regret": [
      {
        "true_p": 0.05,
        "oracle_cost": 76801.85,
        "over_est_p": 0.0935,
        "over_regret": 3369.6,
        "under_est_p": 0.025,
        "under_regret": 11427.38,
        "fixed_5_regret": 0.0
      },
      {
        "true_p": 0.1,
        "oracle_cost": 107150.52,
        "over_est_p": 0.187,
        "over_regret": 0.0,
        "under_est_p": 0.05,
        "under_regret": 6175.89,
        "fixed_5_regret": 6175.89
      },
      {
        "true_p": 0.15,
        "oracle_cost": 124443.66,
        "over_est_p": 0.2805,
        "over_regret": 0.0,
        "under_est_p": 0.075,
        "under_regret": 0.0,
        "fixed_5_regret": 11497.75
      },
      {
        "true_p": 0.2,
        "oracle_cost": 135239.92,
        "over_est_p": 0.374,
        "over_regret": 0.0,
        "under_est_p": 0.1,
        "under_regret": 0.0,
        "fixed_5_regret": 14231.81
      }
    ],
    "channel_scenarios": {
      "First Class": {
        "p": 0.05,
        "qA": 100,
        "qB": 200,
        "p_any_B": 0.3698,
        "exp_cost": 77506.56,
        "cond_B_backlog_unit_days": 18.41,
        "cond_B_on_time_qty_pct": 90.79,
        "cond_B_full_on_time_pct": 81.59,
        "day0_action": "pre=100@0",
        "day4_if_unprepared": "adv@4,exp=0,reg=200"
      },
      "Same Day": {
        "p": 0.05,
        "qA": 100,
        "qB": 200,
        "p_any_B": 0.3698,
        "exp_cost": 76808.09,
        "cond_B_backlog_unit_days": 8.53,
        "cond_B_on_time_qty_pct": 95.73,
        "cond_B_full_on_time_pct": 91.47,
        "day0_action": "pre=100@0",
        "day4_if_unprepared": "adv@4,exp=100,reg=100"
      },
      "Second Class": {
        "p": 0.05,
        "qA": 100,
        "qB": 200,
        "p_any_B": 0.3698,
        "exp_cost": 77506.56,
        "cond_B_backlog_unit_days": 18.41,
        "cond_B_on_time_qty_pct": 90.79,
        "cond_B_full_on_time_pct": 81.59,
        "day0_action": "pre=100@0",
        "day4_if_unprepared": "adv@4,exp=0,reg=200"
      },
      "Standard Class": {
        "p": 0.05,
        "qA": 100,
        "qB": 200,
        "p_any_B": 0.3698,
        "exp_cost": 77506.56,
        "cond_B_backlog_unit_days": 18.41,
        "cond_B_on_time_qty_pct": 90.79,
        "cond_B_full_on_time_pct": 81.59,
        "day0_action": "pre=100@0",
        "day4_if_unprepared": "adv@4,exp=0,reg=200"
      }
    }
  }
};
