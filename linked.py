"""Signal observed at B arrival. Quantity scenarios, no test labels in planning."""
from functools import lru_cache
import numpy as np
from dp_model import eval_b_arrival_cost


def profiles(train, test, bins=1000, exact=True):
    # Only the training distribution supplies conditional severity.
    labels = sorted(train["Shipping Mode"].unique())
    prior = float(train.Late_delivery_risk.mean())
    def mix(g, r):
        counts = np.bincount(g.gap.clip(0,3).astype(int), minlength=4)[1:]
        assert counts.sum() > 0
        return np.r_[1-r, r*counts/counts.sum()]
    yield "pooled", np.array([mix(train, prior)]), np.ones(1), np.zeros(len(test),int)
    for method in ["channel", "logistic"]:
        ps, weights, idx = [], [], np.zeros(len(test),int)
        assert set(test["Shipping Mode"]) <= set(labels)
        for mode in labels:
            g = train[train["Shipping Mode"]==mode]
            mask = test["Shipping Mode"]==mode
            offset = len(ps)
            if method=="logistic":
                # Fixed probability grid, independent of evaluation data.
                grid = np.arange(bins+1)/bins
                idx[mask] = offset + np.rint(test.loc[mask,"pred_late_prob"]*bins).astype(int)
                weights.extend(np.bincount(np.rint(g.pred_late_prob*bins).astype(int),minlength=bins+1))
            else:
                grid = [g.Late_delivery_risk.mean()]
                idx[mask] = offset
                weights.append(len(g))
            ps.extend(mix(g,r) for r in grid)
        if method=="logistic" and exact:
            # Approximate only the ex ante frequency of future signal values.
            # When B arrives, apply the unrounded fitted probability to each row.
            severity=np.array([ps[(i+1)*(bins+1)-1][1:] for i in range(len(labels))])
            channel=test["Shipping Mode"].map(dict(zip(labels,range(len(labels))))).to_numpy()
            prob=test.pred_late_prob.to_numpy()
            idx=len(ps)+np.arange(len(test))
            ps=np.vstack([ps,np.column_stack([1-prob,prob[:,None]*severity[channel]])])
            weights.extend(np.zeros(len(test)))
        yield method, np.array(ps), np.array(weights)/len(train), idx


@lru_cache(None)
def actions(u,a,q,tpre,case):
    A,B,M=case
    # Costs include prebuy, but exclude any pre-arrival rescheduling fee.
    labels, values = [], []
    for move in ([False,True] if a==10 and u+2<10 else [False]):
        for exp in range(0,B+1-q,20):
            x = np.array([eval_b_arrival_cost(u,u+2 if move else a,q,tpre,exp,B-q-exp,A,B,moved_qty=M,
                                            delay_mix=m) for m in np.eye(4)])
            x[:,0] += 150*M*move
            labels.append((move, exp))
            values.append(x)
    return np.array(labels), np.array(values)


DEFAULT=(100,200,100)  # A, B, quantity eligible for a single advance


def choose(state, mix, case=DEFAULT):
    labels, x = actions(*state,case)
    costs = mix @ x[:,:,0].T
    opt = costs.round(7).argmin(axis=1)
    return labels[opt], x[opt], costs[np.arange(len(opt)),opt]


def terminal(a,q,tpre,case):
    # Original order used for A or swapped with prebuy; identical stock-days.
    return q*(750-562.5)+0.6*(case[2]*(10-a)+q*(16-tpre))


def plan(mix, weights, p, case=DEFAULT):
    A,B,M=case
    assert 0<M<=A and B>0 and B%20==0
    assert np.allclose(mix.sum(axis=1),1) and np.isclose(weights.sum(),1)
    nz = weights > 0
    small, mass = mix[nz],weights[nz]
    @lru_cache(None)
    def post(u,a,q,tp):
        return float(mass @ choose((u,a,q,tp),small,case)[2])
    moves={}
    @lru_cache(None)
    def V(t,a,q,tp):
        if t==9:
            return terminal(a,q,tp,case)
        best=float("inf")
        for na in ([a,t+2] if a==10 and t+2<10 else [a]):
            for nq in ([q] if q else range(0,B+1,20)):
                nt=t+3 if nq>q else tp
                fee=150*M*(a!=na)
                cost=fee+p*post(t+1,na,nq,nt)+(1-p)*V(t+1,na,nq,nt)
                if cost<best-1e-7:
                    best=cost
                    moves[t,a,q,tp]=(na,nq,nt,fee)
        return best
    planned=V(0,10,0,0)
    states=[]
    a,q,tp,fees=10,0,0,0
    for t in range(9):
        a,q,tp,fee=moves[t,a,q,tp]
        fees+=fee
        states.append(((t+1,a,q,tp),fees))
    return planned, states, terminal(a,q,tp,case)+fees


def replay(profile, gap, p, case=DEFAULT):
    method,mix,weights,idx=profile
    planned,states,none=plan(mix,weights,p,case)
    total=np.zeros(4)
    bought=0.
    schedule=[]
    for state,fees in states:
        u,a,q,tp=state
        prob=p*(1-p)**(u-1)
        label,paths,_=choose(state,mix,case)
        # Actual delay is used only after the action is fixed.
        realized=paths[idx,gap].mean(axis=0)
        realized[0]+=fees
        total+=prob*realized
        bought+=prob*label[idx,1].mean()
        schedule.append(dict(day=u,original=a,pre=q,arrival=tp,avg_exp=round(float(label[idx,1].mean()),3)))
    any_b=1-(1-p)**9
    total[0]+=(1-p)**9*none
    fixed=choose((4,10,0,0),mix,case)[0][idx,1]
    return dict(method=method, day0_pre=states[0][0][2], planned=round(planned,2),
                cost=round(float(total[0]),2), qty_pct=round(float(total[2]/any_b*100/case[1]),3),
                full_pct=round(float(total[3]/any_b*100),3), expedite=round(float(bought/any_b),3),
                fixed_day4_expedite=round(float(fixed.mean()),3),schedule=schedule)


def evaluate(train,test):
    gap=test.gap.clip(0,3).to_numpy(dtype=int)
    prof=list(profiles(train,test))
    result={str(p):[replay(pr,gap,p) for pr in prof] for p in (.025,.05,.15,.20)}
    fixed=(4,10,0,0)
    counts={}
    for name,mix,_,idx in prof:
        selected=choose(fixed,mix)[0][idx,1]
        for mode in sorted(test["Shipping Mode"].unique()):
            mask=(test["Shipping Mode"]==mode).to_numpy()
            counts.setdefault(mode,{})[name]=int((selected[mask]>0).sum())
    sensitivity = replay(list(profiles(train,test,100,False))[-1],gap,0.05)
    fine = replay(list(profiles(train,test,1000,False))[-1],gap,0.05)
    quantities = {f"{A}_{B}_{M}":[replay(pr,gap,.05,(A,B,M)) for pr in prof]
                  for A,B,M in [(100,100,100),(200,100,200),(200,100,100)]}
    quantities["100_200_100"]=result["0.05"]
    return dict(quantity_cases=quantities,policies=result,day4_unprepared_positive=counts,coarse_grid=sensitivity,fine_grid=fine)