"""Verify mathematical invariants of the 100/200 rush-order model."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))
from dp_model import verify_three_paths, solve_policy


def test_three_paths():
    res = verify_three_paths()
    assert [r["backlog_unit_days"] for r in res["with_guarantee"]] == [280, 20, 100]
    assert [r["backlog_unit_days"] for r in res["without_guarantee"]] == [280, 60, 140]


def test_nested_monotonicity():
    full = solve_policy(p=0.05, allow_advance=True, allow_prebuy=True)
    no_adv = solve_policy(p=0.05, allow_advance=False, allow_prebuy=True)
    no_pre = solve_policy(p=0.05, allow_advance=True, allow_prebuy=False)
    wait = solve_policy(p=0.05, allow_advance=False, allow_prebuy=False)
    assert full["exp_cost"] <= no_adv["exp_cost"] <= wait["exp_cost"]
    assert full["exp_cost"] <= no_pre["exp_cost"] <= wait["exp_cost"]


def test_grid_consistency():
    c20 = solve_policy(p=0.05, step=20)
    c10 = solve_policy(p=0.05, step=10)
    assert c20["exp_cost"] == c10["exp_cost"]
    assert c20["day0_action"] == c10["day0_action"]


if __name__ == "__main__":
    test_three_paths()
    test_nested_monotonicity()
    test_grid_consistency()
    print("ALL INVARIANT TESTS PASSED")
