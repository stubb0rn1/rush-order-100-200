"""Minimal stochastic dynamic programming model for rush-order response
under a hard delivery deadline for customer A.

Core business logic:
- Customer A requires qA units strictly on day D (hard feasibility constraint).
- Customer B arrives at most once on u in {1, ..., D-1} requesting qB units due u+k.
- Split delivery to B is allowed (no fixed shipment fee in the base version).
- Regular procurement is guaranteed within Lo=3 days (counts toward A guarantee G).
- Expedite procurement is faster (Lf=2 days) but uncertain: full on-time,
  partial accept (half rounded down to 20 units), full reject, or late (+2 days).
- Same-day shift rule: any rejected/unaccepted expedite gap can be shifted to
  regular procurement on the same day before cutoff.
"""

from functools import lru_cache
from typing import Dict, List, Optional, Tuple


def verify_three_paths(
    D: int = 10, qA: int = 100, qB: int = 200, due_B: int = 6
) -> Dict[str, List[dict]]:
    """Verify the three day-4 rush-order fulfillment paths."""

    def simulate(arrivals: Dict[int, int], guaranteed_days: set, name: str) -> dict:
        I = 0
        a = qA
        b = qB
        backlog_unit_days = 0
        on_time_B = 0
        ship_log = []
        for t in range(1, D + 1):
            I += arrivals.get(t, 0)
            G = sum(qty for day, qty in arrivals.items() if t < day <= D and day in guaranteed_days)
            if t == D:
                assert I >= a, f"{name}: violated A hard deadline"
                I -= a
                a = 0
                y = min(b, I)
                I -= y
                b -= y
                if y > 0:
                    ship_log.append((t, y))
            elif t >= due_B and b > 0:
                y = min(b, I, I + G - a)
                I -= y
                b -= y
                if y > 0:
                    ship_log.append((t, y))
                if t == due_B:
                    on_time_B = y
            if t >= due_B and b > 0:
                backlog_unit_days += b
        assert a == 0 and b == 0
        return {
            "name": name,
            "on_time_B": on_time_B,
            "on_time_pct": round(100.0 * on_time_B / qB, 1),
            "backlog_unit_days": backlog_unit_days,
            "ship_log": ship_log,
        }

    p1 = {6: 100, 8: 140, 10: 60}
    p2 = {6: 180, 7: 60, 10: 60}
    p3 = {6: 100, 7: 140, 10: 60}

    return {
        "with_guarantee": [
            simulate(p1, {6, 10}, "接140晚到"),
            simulate(p2, {6, 7, 10}, "接80准时并转普通60"),
            simulate(p3, {6, 7, 10}, "全拒并同日转普通140"),
        ],
        "without_guarantee": [
            simulate(p1, {6, 10}, "接140晚到(保守)"),
            simulate(p2, {6, 10}, "接80准时(保守)"),
            simulate(p3, {6, 10}, "全拒转普通(保守)"),
        ],
    }


def eval_b_arrival_cost(
    u: int,
    a_orig: int,
    q_pre: int,
    t_pre: int,
    q_exp: int,
    q_reg: int,
    qA: int = 100,
    qB: int = 200,
    same_day_shift: bool = True,
    c_o: float = 750.0,
    g_exp: float = 300.0,
    h: float = 0.6,
    beta: float = 750.0,
    v: float = 562.5,
    D: int = 10,
    k: int = 2,
    T: int = 15,
    probs: Tuple[float, float, float, float] = (0.50, 0.20, 0.15, 0.15),
    moved_qty=None, delay_mix=None,
) -> Optional[Tuple[float, float, float, float]]:
    """Evaluate expected cost & service metrics after B arrives on day u."""
    due_B = u + k
    pi_on, pi_part, pi_rej, pi_late = probs
    outcomes = []
    if q_exp == 0:
        outcomes.append((1.0, 0, 0, None))
    elif delay_mix is not None:
        # Transfer only the delay shape, assuming full acceptance.
        outcomes.extend((pr, q_exp, u + 2 + d, None) for d, pr in enumerate(delay_mix))
    else:
        shift_day = u + 3 if same_day_shift else u + 4
        outcomes.append((pi_on, q_exp, u + 2, None))
        q_acc = (q_exp // 40) * 20
        q_miss = q_exp - q_acc
        outcomes.append((pi_part, q_acc, u + 2, (q_miss, shift_day)))
        outcomes.append((pi_rej, 0, 0, (q_exp, shift_day)))
        outcomes.append((pi_late, q_exp, u + 4, None))

    exp_cost = 0.0
    exp_backlog = 0.0
    exp_on_time_qty = 0.0
    exp_full_on_time = 0.0

    for prob, e_qty, e_day, shift_info in outcomes:
        if prob == 0:
            continue
        arrivals: Dict[int, int] = {}
        guaranteed = {}

        def add_arr(day: int, qty: int, is_g: bool) -> None:
            if qty <= 0:
                return
            arrivals[day] = arrivals.get(day, 0) + qty
            if is_g:
                guaranteed[day] = guaranteed.get(day, 0) + qty

        moved = qA if moved_qty is None else moved_qty
        add_arr(a_orig, moved, True)
        add_arr(D, qA - moved, True)
        add_arr(t_pre, q_pre, True)
        add_arr(u + 3, q_reg, True)
        if e_qty > 0:
            # Unguaranteed expedite supply does not count in G before arrival
            add_arr(e_day, e_qty, False)
        if shift_info is not None:
            sqty, sday = shift_info
            add_arr(sday, sqty, sday <= D)
            reg_total = q_reg + sqty
        else:
            reg_total = q_reg

        if sum(q for d, q in arrivals.items() if d <= D) < qA:
            return None

        I = 0
        a = qA
        b = qB
        hold_ud = 0
        back_ud = 0
        on_time_y = 0

        for t in range(1, T + 1):
            I += arrivals.get(t, 0)
            G = sum(q for day, q in guaranteed.items() if t < day <= D)
            if t == D:
                if I < a:
                    return None
                I -= a
                a = 0
                y = min(b, I)
                I -= y
                b -= y
                if t <= due_B:
                    on_time_y += y
            elif t >= u and b > 0:
                y = min(b, I, max(0, I + G - a))
                I -= y
                b -= y
                if t <= due_B:
                    on_time_y += y
            hold_ud += I
            if t >= due_B and b > 0:
                back_ud += b

        assert a == 0 and b == 0
        proc_cost = (q_pre + reg_total) * c_o + e_qty * (c_o + g_exp)
        scen_cost = proc_cost + h * hold_ud + beta * back_ud - v * I
        exp_cost += prob * scen_cost
        exp_backlog += prob * back_ud
        exp_on_time_qty += prob * on_time_y
        if on_time_y >= qB:
            exp_full_on_time += prob

    return (exp_cost, exp_backlog, exp_on_time_qty, exp_full_on_time)


def solve_policy(
    p: float = 0.05,
    qA: int = 100,
    qB: int = 200,
    allow_advance: bool = True,
    allow_prebuy: bool = True,
    same_day_shift: bool = True,
    advance_unit_fee: float = 150.0,
    split_advance_qty: Optional[int] = None,
    c_o: float = 750.0,
    g_exp: float = 300.0,
    h: float = 0.6,
    beta: float = 750.0,
    v: float = 562.5,
    D: int = 10,
    k: int = 2,
    T: int = 15,
    step: int = 20,
    probs: Tuple[float, float, float, float] = (0.50, 0.20, 0.15, 0.15),
    delay_mix=None,
) -> dict:
    """Solve the finite-horizon stochastic DP via exact backward induction."""
    if not 0 < p <= 1 or step <= 0 or qB % step or T < D + 4:
        raise ValueError("Check p, grid and settlement horizon")
    if delay_mix is not None and (len(delay_mix) != 4 or min(delay_mix) < 0 or abs(sum(delay_mix)-1) > 1e-8):
        raise ValueError("Four delay probabilities must sum to one")
    pre_grid = list(range(0, qB + 1, step)) if allow_prebuy else [0]
    adv_qty = qA if split_advance_qty is None else min(qA, split_advance_qty)
    e_adv_total = advance_unit_fee * adv_qty

    @lru_cache(maxsize=None)
    def best_after_B(u: int, a_orig: int, q_pre: int, t_pre: int):
        shortfall = max(0, qB - q_pre)
        adv_options = [(a_orig, 0.0, "keep")]
        if allow_advance and a_orig == D and u + 2 < D:
            adv_options.append((u + 2, e_adv_total, f"adv@{u}"))

        best = None
        for a_eff, adv_cost, adv_tag in adv_options:
            for q_exp in range(0, shortfall + 1, step):
                q_reg = shortfall - q_exp
                res = eval_b_arrival_cost(
                    u, a_eff, q_pre, t_pre, q_exp, q_reg,
                    qA=qA, qB=qB, same_day_shift=same_day_shift,
                    c_o=c_o, g_exp=g_exp, h=h, beta=beta, v=v,
                    D=D, k=k, T=T, probs=probs, moved_qty=adv_qty, delay_mix=delay_mix,
                )
                if res is None:
                    continue
                total_cost = adv_cost + res[0]
                if best is None or total_cost < best[0]:
                    best = (total_cost, res[1], res[2], res[3], f"{adv_tag},exp={q_exp},reg={q_reg}")
        return best

    def no_B_terminal_cost(a_orig: int, q_pre: int, t_pre: int) -> float:
        arrivals: Dict[int, int] = {a_orig: adv_qty}
        arrivals[D] = arrivals.get(D, 0) + qA - adv_qty
        if q_pre > 0:
            arrivals[t_pre] = arrivals.get(t_pre, 0) + q_pre
        I = 0
        hold_ud = 0
        for t in range(1, T + 1):
            I += arrivals.get(t, 0)
            if t == D:
                I -= qA
            hold_ud += I
        return q_pre * c_o + h * hold_ud - v * I

    @lru_cache(maxsize=None)
    def V(t: int, a_orig: int, q_pre: int, t_pre: int):
        if t == D:
            return (no_B_terminal_cost(a_orig, q_pre, t_pre), 0.0, 0.0, 0.0, "end_noB")

        adv_opts = [(a_orig, 0.0, False)]
        if allow_advance and a_orig == D and t + 2 < D:
            adv_opts.append((t + 2, e_adv_total, True))

        pre_opts = [(q_pre, t_pre, False)]
        if allow_prebuy and q_pre == 0:
            for qp in pre_grid:
                if qp > 0:
                    pre_opts.append((qp, t + 3, True))

        best = None
        for a_new, adv_cost, did_adv in adv_opts:
            for qp_new, tp_new, did_pre in pre_opts:
                if t + 1 < D:
                    rb = best_after_B(t + 1, a_new, qp_new, tp_new)
                    rn = V(t + 1, a_new, qp_new, tp_new)
                    ec = adv_cost + p * rb[0] + (1.0 - p) * rn[0]
                    eb = p * rb[1] + (1.0 - p) * rn[1]
                    eot = p * rb[2] + (1.0 - p) * rn[2]
                    efull = p * rb[3] + (1.0 - p) * rn[3]
                else:
                    ec = adv_cost + no_B_terminal_cost(a_new, qp_new, tp_new)
                    eb = eot = efull = 0.0
                if best is None or ec < best[0]:
                    tags = []
                    if did_adv:
                        tags.append(f"adv@{t}")
                    if did_pre:
                        tags.append(f"pre={qp_new}@{t}")
                    best = (ec, eb, eot, efull, "+".join(tags) if tags else "wait")
        return best

    res = V(0, D, 0, 0)
    p_any_B = 1.0 - (1.0 - p) ** (D - 1)
    return {
        "p": p,
        "qA": qA,
        "qB": qB,
        "p_any_B": round(p_any_B, 4),
        "exp_cost": round(res[0], 2),
        "cond_B_backlog_unit_days": round(res[1] / p_any_B, 2),
        "cond_B_on_time_qty_pct": round(100.0 * (res[2] / p_any_B) / qB, 2),
        "cond_B_full_on_time_pct": round(100.0 * (res[3] / p_any_B), 2),
        "day0_action": res[4],
        "day4_if_unprepared": best_after_B(4, D, 0, 0)[4] if D > 4 else None,
    }


def evaluate_misestimated_p(true_p: float, believed_p: float, step: int = 20) -> float:
    """Solve under believed_p, then evaluate the resulting policy under true_p."""
    D, k, T = 10, 2, 15
    qA, qB = 100, 200
    c_o, h, v, e_adv_total = 750.0, 0.6, 562.5, 15000.0
    pre_grid = list(range(0, qB + 1, step))

    @lru_cache(maxsize=None)
    def best_after_B(u: int, a_orig: int, q_pre: int, t_pre: int) -> float:
        shortfall = max(0, qB - q_pre)
        adv_options = [(a_orig, 0.0)]
        if a_orig == D and u + 2 < D:
            adv_options.append((u + 2, e_adv_total))
        best = None
        for a_eff, adv_cost in adv_options:
            for q_exp in range(0, shortfall + 1, step):
                res = eval_b_arrival_cost(
                    u, a_eff, q_pre, t_pre, q_exp, shortfall - q_exp,
                    qA=qA, qB=qB, c_o=c_o, h=h, v=v, D=D, k=k, T=T
                )
                if res is None:
                    continue
                tc = adv_cost + res[0]
                if best is None or tc < best:
                    best = tc
        return best

    def no_B_cost(a_orig: int, q_pre: int, t_pre: int) -> float:
        arrivals = {a_orig: qA}
        if q_pre > 0:
            arrivals[t_pre] = arrivals.get(t_pre, 0) + q_pre
        I = 0
        hold_ud = 0
        for t in range(1, T + 1):
            I += arrivals.get(t, 0)
            if t == D:
                I -= qA
            hold_ud += I
        return q_pre * c_o + h * hold_ud - v * I

    policy = {}

    @lru_cache(maxsize=None)
    def V_bel(t: int, a_orig: int, q_pre: int, t_pre: int) -> float:
        if t == D:
            return no_B_cost(a_orig, q_pre, t_pre)
        adv_opts = [(a_orig, 0.0)]
        if a_orig == D and t + 2 < D:
            adv_opts.append((t + 2, e_adv_total))
        pre_opts = [(q_pre, t_pre)]
        if q_pre == 0:
            for qp in pre_grid:
                if qp > 0:
                    pre_opts.append((qp, t + 3))
        best = None
        best_next = None
        for a_new, adv_cost in adv_opts:
            for qp_new, tp_new in pre_opts:
                if t + 1 < D:
                    ec = adv_cost + believed_p * best_after_B(t + 1, a_new, qp_new, tp_new) + (1.0 - believed_p) * V_bel(t + 1, a_new, qp_new, tp_new)
                else:
                    ec = adv_cost + no_B_cost(a_new, qp_new, tp_new)
                if best is None or ec < best:
                    best = ec
                    best_next = (a_new, qp_new, tp_new, adv_cost)
        policy[(t, a_orig, q_pre, t_pre)] = best_next
        return best

    V_bel(0, D, 0, 0)

    def eval_true(t: int, a_orig: int, q_pre: int, t_pre: int) -> float:
        if t == D:
            return no_B_cost(a_orig, q_pre, t_pre)
        a_new, qp_new, tp_new, adv_cost = policy[(t, a_orig, q_pre, t_pre)]
        if t + 1 < D:
            return adv_cost + true_p * best_after_B(t + 1, a_new, qp_new, tp_new) + (1.0 - true_p) * eval_true(t + 1, a_new, qp_new, tp_new)
        return adv_cost + no_B_cost(a_new, qp_new, tp_new)

    return round(eval_true(0, D, 0, 0), 2)