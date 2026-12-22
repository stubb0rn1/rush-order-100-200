# 既有交期约束下的急单响应：100/200 数量模型与预测误差分析

这个仓库实现了以下研究场景的最小可验证优化模型与机器学习接口，所有逻辑按**贴近实际采购流程**的原则设定：

- **客户 A** 在第 10 天固定要货（硬交期，绝对不能迟到）；
- **客户 B** 在观察期内最多出现一次急单，要求下单后 2 天交付；
- **允许分批交货**（首版不加固定配送费，便于先理清核心机制）；
- **先询容量 + 当天转单**：加急供应商若拒单或只接一半，在当天截单前把缺口立刻转给有保证的普通渠道；
- **预测与优化分开**：机器学习只负责估计“晚交/拒单/到货概率”，决定买多少、何时提前仍由随机动态规划（DP）最小化期望总费用。

> **数据与隐私声明**：本仓库不包含任何企业私有数据。默认算例中的价格和比例参照 2021 年 MISUMI 单件历史公开目录并作透明情景假设；真实订单预测脚本面向 Kaggle 公开数据集 [DataCo Smart Supply Chain](https://www.kaggle.com/datasets/shashwatwork/dataco-smart-supply-chain-for-big-data-analysis/data)，请自行下载 CSV 后运行。

## 目录结构

```text
.
├── src/
│   ├── dp_model.py                 # 100/200 核心随机动态规划求解器与三条路径核算
│   ├── run_experiments.py          # 运行策略对比、三种数量比例对比与预测误差损失实验
│   └── train_dataco_delay_model.py # DataCo 按普通/加急渠道预测晚交概率的 ML 脚本
├── tests/
│   └── test_invariants.py          # 库存守恒、A 硬交期、嵌套单调性与步长一致性检查
├── results/                        # 运行脚本后自动生成的 JSON 结果
├── requirements.txt
└── .gitignore
```

## 快速运行

```bash
pip install -r requirements.txt
python tests/test_invariants.py
python src/run_experiments.py
```

## 运行 DataCo 真实订单延迟预测

1. 从 Kaggle 下载 `DataCoSupplyChainDataset.csv`，放到 `data/DataCoSupplyChainDataset.csv`。
2. 运行：

```bash
python src/train_dataco_delay_model.py --csv data/DataCoSupplyChainDataset.csv
```

脚本会严格按**时间切分**训练与测试集（避免数据泄漏），仅使用发货前已知字段，按运输方式（Standard / Second / First / Same Day）分别输出晚交概率、Brier 分数和校准偏差，结果保存至 `results/dataco_channel_delay_stats.json`，可直接用于替换 `dp_model.py` 中的晚交概率情景参数。

## 主要验证结果（默认情景假设参数）

- **三条路径核对**（A=100, B=200, 第 4 日下单, 申请加急 140 件）：
  - 接 140 件第 8 日晚到：280 件·日延期
  - 全部拒单并同日转普通（第 7 日到）：100 件·日延期
  - 接 80 件准时并同日转普通 60 件：20 件·日延期
- **100/200 四类策略对比（每日 5% 概率来急单）**：
  - 完整联合优化（第 0 日先买 100 件 + 来单后提前原单）：**76,801.85 日元**（B 按时件数 96.13%）
  - 禁止原单提前（被迫第 0 日买满 200 件）：80,171.45 日元
  - 禁止 B 前预购：88,229.23 日元
  - 等单处理：102,605.79 日元
- **三种数量比例对比（p=5%）**：
  - `A=100, B=100`：36,716 日元（提前原单省 3,370）
  - `A=100, B=200`：76,802 日元（提前原单省 3,369）
  - `A=200, B=100`（原单只能整批提前）：40,086 日元（提前原单省 0）
  - `A=200, B=100`（允许拆出 100 件提前）：36,716 日元（提前原单省 3,370）
- **预测误差压力测试（p=5%）**：
  - 高估 1.87 倍（多买 100 件）：多亏 3,369.60 日元
  - 低估 0.50 倍（放弃预购）：多亏 11,427.38 日元（约为高估的 3.4 倍）
