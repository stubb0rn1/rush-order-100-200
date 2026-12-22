"""Verify mathematical invariants of the 100/200 rush-order model."""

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


def test_split_and_delay():
    from dp_model import eval_b_arrival_cost
    # 100 out of 200 move to day 6. No extra stock is held before day 10.
    result = eval_b_arrival_cost(4, 6, 0, 0, 0, 100, qA=200, qB=100, moved_qty=100)
    assert result == (75000 + 300*0.6, 0, 100, 1)
    result = eval_b_arrival_cost(4, 10, 0, 0, 200, 0, delay_mix=[0, 1, 0, 0])
    assert result[1:] == (200, 0, 0)


if __name__ == "__main__":
    test_split_and_delay()
    test_three_paths()
    test_nested_monotonicity()
    test_grid_consistency()
    print("ALL INVARIANT TESTS PASSED")