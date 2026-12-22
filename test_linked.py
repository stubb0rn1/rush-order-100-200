import numpy as np
from linked import choose, plan, replay
from dp_model import solve_policy

if __name__ == "__main__":
    mix=np.array([[.5,.2,.1,.2]])
    w=np.ones(1)
    expected=solve_policy(delay_mix=tuple(mix[0]))["exp_cost"]
    assert abs(plan(mix,w,.05)[0]-expected)<.01
    actions=choose((8,10,100,3),np.eye(4))[0]
    assert actions[0,1]>0 and actions[-1,1]==0
    profile=("fixed",np.eye(4),np.ones(4)/4,np.array([0,1]))
    a,b=[replay(profile,np.array([d,d]),.05) for d in (0,3)]
    assert a["schedule"]==b["schedule"] and a["cost"]!=b["cost"]
    for A,B,M in [(100,100,100),(200,100,200),(200,100,100)]:
        ref=solve_policy(qA=A,qB=B,split_advance_qty=M,delay_mix=tuple(mix[0]))
        assert abs(plan(mix,w,.05,(A,B,M))[0]-ref["exp_cost"])<.01
    print("Linked checks passed")