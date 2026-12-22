const {sim,ml}=report
let zh=new URLSearchParams(location.search).get('lang')==='zh', path=1, safe=0, p=.05, risk=1
const L=(j,c)=>zh?c:j
const money=n=>'¥'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const pct=n=>(100*n).toFixed(2)+'%'
const main=document.querySelector('main'),lang=document.querySelector('#lang')
const tabs=(id,names,index)=>`<div class="tabs">${names.map((name,i)=>`<button data-id="${id}" data-n="${i}" aria-pressed="${index===i}">${name}</button>`).join('')}</div>`
const nums=rows=>`<div class="numbers">${rows.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`
const table=(head,rows)=>`<div class="scroll"><table><thead><tr>${head.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const detail=(a,b)=>`<details><summary>${a}</summary><p>${b}</p></details>`
function render(){
 document.documentElement.lang=zh?'zh-CN':'ja'
 lang.textContent=zh?'日本語':'中文'
 const sections=L(['納期と配分','調達費用','遅延予測','到着シナリオ','予測と発注'],['交期与配货','采购费用','晚交预测','到货情景','预测与采购'])
 document.querySelector('nav').innerHTML=sections.map((x,i)=>`<a href="#s${i}">${x}</a>`).join('')
 const section=(i,title)=>`<section id="s${i}"><small>0${i+1}　/　${sections[i]}</small><h2>${title}</h2>`
 const r=sim.three_paths[safe?'without_guarantee':'with_guarantee'][path]
 const I=[100,180,100][path],G=60+(safe?0:[0,60,140][path])
 const rows=sim.strategies_by_p[p], f=rows.full, n=rows.no_advance
 const modes=Object.entries(ml.by_shipping_mode)
 const qty=L('個','件'), day=L('日目','日')
 main.innerHTML=`<div class="hero"><div><small>SUPPLY CHAIN　 /　 100 + 200</small>
 <h1>${L('先約の100個を守り、<br>急ぎの200個をどう届けるか','先保住 A 的 100 件，<br>B 的 200 件怎么交？')}</h1>
 <p>${L('急な注文に、手元の部品を何個まで回せるか。通常便で補える数量と特急便の到着日を変えて、納期と費用を比べます。','两张订单共用一种零件。改变特急接单结果与普通补货保障，观察今天能交多少，以及为此要花多少钱。')}</p></div>
 <svg viewBox="0 0 440 254" role="img" aria-label="A 100 / B 200"><defs><g id="box"><path fill="#d0f6eb" d="M0 0l30 -16 30 16 -30 16Z"/><path fill="#60c9b6" d="M0 0l30 16v34L0 34Z"/><path fill="#278e86" d="M30 16L60 0v34L30 50Z"/><path stroke="white" stroke-width="5" fill="none" d="M17 -9l30 16v13"/></g></defs>
 <path d="M20 146L196 45 415 157 232 252Z" fill="#20525e"/><path d="M92 135H203L312 63M203 135L312 193" fill="none" stroke="#a6f1dc" stroke-dasharray="7 6" stroke-width="3"/>
 <use href="#box" x="22" y="115"/><use href="#box" x="85" y="115"/><use href="#box" x="54" y="63"/>
 <circle cx="203" cy="135" r="7" fill="#ffb378"/>
 <g fill="#133345" stroke="#70d9c2"><rect x="280" y="24" width="146" height="75" rx="12"/><rect x="280" y="156" width="146" height="75" rx="12" stroke="#ffb378"/></g>
 <g font-size="24" font-weight="700" fill="white"><text x="296" y="58">A　100</text><text x="296" y="190">B　200</text></g>
 <g font-size="14" letter-spacing="2"><text x="297" y="82" fill="#83efcc">DAY 10</text><text x="297" y="214" fill="#ffbc82">DAY 06</text></g></svg></div>
 ${section(0,L('6日目に、Bへ何個出荷できるか','第 6 天，最多能给 B 发多少件？'))}
 <div class="timeline">${L(['Bから200個受注','Bの納期・元の100個が入荷','振替分が入荷','Aに100個納品'],['B 下单 200 件','B 到期，原货到 100 件','转普通的货到库','A 交齐 100 件']).map((x,i)=>`<div><b>${[4,6,7,10][i]}${day}</b>${x}</div>`).join('')}</div>
 <p>${L('10日目に60個の入荷が確定しています。残り140個を特急便で依頼し、引き受けてもらえなかった分は当日中に通常便へ振り替えます。','另有 60 件保证第 10 天到货。企业申请加急 140 件，未受理部分当天转普通采购。切换下面的条件，比较同一笔订单的交付过程。')}</p>
 ${tabs('path',L(['140個・2日遅れ','80個・予定どおり','全数引受不可'],['接 140 件，晚 2 天','接 80 件，准时','全部拒单']),path)}
 ${tabs('safe',L(['振替分の納期保証あり','保証なし'],['转单货有到货保证','转单货无保证']),safe)}
 ${nums([[L('手元の在庫 I','手头现货 I'),I+qty],[L('確約済みの入荷 G','可靠在途 G'),G+qty],[L('Bの遅延量 × 日数','累计延误'),r.backlog_unit_days+L(' 個日',' 件·日')]])}
 <div class="row"><b>B · ${r.on_time_B} / 200 ${qty}　${r.on_time_pct}%</b><span>${r.ship_log.map(([d,q])=>d+day+' × '+q+qty).join('　')}</span></div>
 <div class="track"><div style="width:${r.on_time_pct}%"></div></div>
 <p>${L('緑は納期内に渡せる数量です。残りは入荷後に出荷します。保証なしの場合も実際の入荷日は同じで、入荷前に確約分として数えられない点だけが変わります。','绿色表示按时交付的件数，橙色表示晚交件数。两种保障情景的实际到货日相同，区别在于尚未入库时，能否把这笔货算作 A 的保障。')}</p>
 ${detail(L('出荷上限の計算','安全发货上限怎么算'),`min(200, ${I}, ${I} + ${G} − 100) = ${r.on_time_B} ${qty}。 ${L('Bの残数、現物、Aの100個を確保した後の余力のうち、最も小さい値を使います。','分别检查 B 欠量、实际库存、扣除 A 承诺后的可用量。若库存与保障之和不足 100，须先落实补货。')}`)}
 </section>
 ${section(1,L('先に買っておく数量は、いつ変わるか','急单概率变化时，应该预购多少？'))}
 <p>${L('1日目から9日目まで、Bの注文は最大1回です。まだ注文がないときの翌日の受注確率を選んでください。','第 1 至 9 天最多出现一笔 B 订单。选择尚未接单时，次日首次接单的概率。')}</p>
 ${tabs('p',['5%','15%','20%'],[.05,.15,.2].indexOf(p))}
 ${nums([[L('期間中の受注確率','期间接单概率'),pct(f.p_any_B)],[L('初日の事前購入','第 0 天预购'),f.day0_action.split('=')[1].split('@')[0]+qty],[L('前倒しによる節約額','允许提前节省'),money(n.exp_cost-f.exp_cost)]])}
 ${table(L(['方策','期待費用','納期内の数量比率','全数納期遵守率'],['策略','期望费用','按时数量比例','整单按时率']),['full','no_advance','no_prebuy','wait_only'].map((key,i)=>{const a=rows[key];return [L(['全選択肢','前倒しなし','事前購入なし','受注後に追加のみ'],['全部选项','禁止原单提前','禁止预购','仅接单后追加'])[i],money(a.exp_cost),a.cond_B_on_time_qty_pct+'%',a.cond_B_full_on_time_pct+'%']}))}
 <div class="note">${p===.05?L('前倒しを認めると、初日の購入は200個から100個に減ります。費用は下がりますが、Bの全数納期遵守率は100%から90.79%になります。','允许原单提前后，期初预购从 200 件降至 100 件。费用下降，但 B 整单按时率从 100% 降至 90.79%。'):L('初日に200個を購入するため、前倒しの選択肢を加えても費用は変わりません。','两种方案都在第 0 天预购 200 件。此时开放原单提前没有进一步节省费用。')}</div>
 ${detail(L('確率的動的計画法と費用の前提','随机动态规划如何比较策略'),L('未受注の日は翌日に受注する場合としない場合の費用を確率で加重し、最終日から逆算します。受注時に調達量を決め、以後は入荷に応じて出荷します。通常750円、特急は300円増、前倒し150円、残存価値562.5円。1個1日当たり保管0.6円、遅延750円。固定送料はゼロです。','未接单时，把次日来单和不来单的后续费用按概率加权，从末期倒推。接单时确定采购组合，之后按到货发货。每件普通价 750 日元、特急加价 300、提前费 150、残值 562.5。每件每天持有费 0.6、延期费 750，无固定运费。'))}
 <p class="muted">${L('仮定した特急便の内訳は全数定時50%、一部受託20%、拒否15%、2日遅れ15%。費用は未受注も含み、Bの指標は受注時のみ集計します。','合成情景中，全部准时、部分接受、拒单、晚两天的概率为 50%、20%、15%、15%。费用含无订单路径，B 的交付指标只统计有订单的情形。')}</p></section>
 ${section(2,L('配送方法が分かれば、遅れをどこまで予測できるか','知道配送方式后，其他特征还能帮多少忙？'))}
 <p>${L('DataCoの180,519明細から配送キャンセルを除き、注文日時で分割しました。境界の直前8日間は学習から外し、同じ注文が両側に入らないことを確認しました。','DataCo 共 180,519 行。剔除 7,754 条取消记录，按订单时间切分，训练集末尾预留 8 天等待结果确认，并检查同一订单不会跨组。')}</p>
 ${nums([[L('学習明細','训练明细'),ml.n_train.toLocaleString()],[L('テスト明細','测试明细'),ml.n_test.toLocaleString()],['ROC-AUC',ml.model_roc_auc]])}
 ${table(L(['推定方法','ブライアスコア ↓'],['预测方法','布里尔分数 ↓']),[ [L('全体の遅延率','统一历史晚交率'),ml.baseline_brier],[L('配送方法別の遅延率','按渠道统计晚交率'),ml.mode_brier],[L('ロジスティック回帰','逻辑回归'),ml.model_brier] ].map(([a,b])=>[a,`<span class="bar"><em style="width:${b*350}%"></em></span>${b}`]))}
 <p>${L('スコアは予測確率と実績の二乗誤差の平均で、小さいほど良好です。全体平均に比べて改善しましたが、配送方法別の過去実績とほぼ同じです。','分数是预测概率与实际标签的平均平方误差，越低越好。模型优于统一历史概率，但与按配送方式统计的历史概率基本持平。')}</p>
 ${table(L(['配送方法','テスト明細','実際の遅延率','平均予測'],['配送方式','测试明细','实际晚交率','平均预测']),modes.map(([key,a])=>[key,a.n_test,pct(a.actual_late_rate),pct(a.mean_pred_late_prob)]))}
 ${detail(L('学習方法と予測の限界','从特征到拟合'),L('配送方法、地域、顧客区分、決済種別をカテゴリ変数とし、予定日数、数量、売上、割引率、注文月、曜日を標準化します。L2正則化ロジスティック回帰で遅延確率を推定します。Same Dayでは予測が実績を下回ります。','配送方式、市场、地区、客户类型、支付类型做独热编码。承诺天数、数量、销售额、折扣率、月份和星期做标准化。用 L2 正则化逻辑回归拟合晚交概率。Same Day 的预测明显偏低，整体均值接近不能保证各组都准确。'))}</section>
 ${section(3,L('到着の遅れ方で、特急便の発注量は変わるか','晚交天数分布如何影响加急数量？'))}
 <p>${L('学習期間の配送実績から、予定内・1日遅れ・2日遅れ・3日以上の割合を求め、特急便が2・3・4・5日後に届く仮想条件に置き換えました。全数引受を仮定します。','取训练期各渠道的准时、晚 1 天、晚 2 天、晚至少 3 天的比例，映射为下单后第 2、3、4、5 天到货。假设全部受理，超过 3 天的延迟截到 3 天。')}</p>
 ${table(L(['分布の参照元','予定内','2日以上遅れ','特急の数量*','期待費用'],['分布来源','准时或提前','晚至少 2 天','加急量*','期望费用']),modes.map(([key,a])=>{let m=a.train_delay_mix,v=sim.channel_scenarios[key];return [key,pct(m[0]),pct(m[2]+m[3]),v.day4_if_unprepared.split('exp=')[1].split(',')[0]+qty,money(v.exp_cost)]}))}
 <p class="muted">* ${L('数量は事前手配なしで4日目に受注した場合。費用は日々の受注確率5%で初日から最適化した全経路の平均です。','数量对应未预购、未提前且第 4 天接单的指定状态。费用对应日概率 5% 时从第 0 天优化的全部路径平均值。')}</p>
 <div class="note">${L('ここで変えたのは配送日数の分布だけです。回帰の出力は使っていません。配送実績から調達先の拒否率や急な注文の発生率は推定できません。','这里替换的是历史延迟分布。逻辑回归单独评估，未接入这张表。配送记录无法直接估计供应商拒单率或客户急单发生率。')}</div>
 ${detail(L('受注確率を読み違えた場合','把急单概率估错会怎样'),L('真の受注確率が5%の合成例では、9.35%と見積もると3,369.60円、2.5%と見積もると11,427.38円の追加費用が生じました。誤差の幅が異なるため、過小評価が常に不利とは言えません。','在真实日概率为 5% 的合成实验中，按 9.35% 做决策多花 3,369.60 日元，按 2.5% 做决策多花 11,427.38 日元。两种误差幅度不同，无法断言低估总是更贵。'))}</section>
 ${section(4,L('個別の予測で特急の数量は変わるか','逐条预测晚交风险，会多订多少加急件？'))}
 <p>${L('受注時に遅延確率を推定し、学習期間の配送方法別の遅延日数で到着日を振り分けます。発注量を決めた後、テスト期間の実績で費用を計算します。','接到 B 时，把预测的晚交概率按训练期同渠道的晚交天数比例拆分。先决定加急件数，再用测试期的延迟记录结算。')}</p>
 ${tabs('risk',['2.5%','5%','15%','20%'],risk)}
 <p>${L('日次受注確率','每日急单概率')} ${[2.5,5,15,20][risk]}% · ${L('特急は全数引受','加急全部受理')}</p>
 ${table(L(['予測方法','初日の購入量','8日目受注時の平均特急量','期待費用','納期内の数量比','全数納期内'],['预测依据','首日预购','第 8 天接单时平均加急量','期望费用','按时件数比例','整单按时率']),ml.linked.policies[[.025,.05,.15,.2][risk]].map((v,i)=>[L(['全体平均','配送方法別','ロジスティック回帰'],['总体历史','渠道历史','逻辑回归'])[i],v.day0_pre+qty,v.schedule[7].avg_exp.toFixed(2)+qty,money(v.cost),v.qty_pct.toFixed(2)+'%',v.full_pct.toFixed(2)+'%']))}
 <div class="note">${L('5%の場合、配送方法別の実績と比べて全数納期内の割合が2.77ポイント上がりました。費用差は約2円で、確率の丸め方で逆転します。','在 5% 情景下，相比渠道历史，逐条预测使 B 整单按时率提高 2.77 个百分点。费用只差约 2 日元，概率取整可使排序反转。')}</div>
 ${detail(L('検証の範囲','回放范围'),L('テスト明細43,119件を各受注日に当てはめ、未受注も含めて加重平均しました。配送の遅れを調達に置き換えた試算です。','将 43,119 条测试明细分别代入九个接单日，费用按首次接单概率及无单概率加权。交付率仅统计有 B 的情况。配送延迟用作采购情景，费用来自模拟。'))}</section>`
}
main.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {id,n}=b.dataset
 const open=[...main.querySelectorAll('details')].map(d=>d.open)
 if(id==='risk')risk=+n
 if(id==='path')path=+n
 if(id==='safe')safe=+n
 if(id==='p')p=[.05,.15,.2][n]
 render()
 main.querySelectorAll('details').forEach((d,i)=>d.open=open[i])
 main.querySelector(`[data-id="${id}"][data-n="${n}"]`).focus({preventScroll:true})
})
lang.onclick=()=>{
 zh=!zh
 const url=new URL(location.href)
 url.searchParams.set('lang',zh?'zh':'ja')
 history.replaceState(null,'',url)
 render()
}
render()