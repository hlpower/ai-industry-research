# 第 2 章 算力层：GPU / ASIC / CPU / 加速卡（25 分钟，重点）

> 这是 AI 产业链**价值量最大、利润最集中**的一层。理解这一层是理解所有下游环节的前提。

## 2.1 环节地图

```
算力芯片
├── GPU（通用 AI 加速）
│   ├── NVIDIA：H100 / H200 / B200 / GB200 / GB300 / Rubin（2026）
│   └── AMD：MI300X / MI325X / MI350 / MI400
├── ASIC（定制 AI 芯片）
│   ├── Broadcom：为 Google TPU、Meta MTIA 代设计 ★最大赢家
│   ├── Marvell：为 AWS Trainium、微软 MAIA 代设计
│   ├── Google TPU v5/v6/v7（自研+博通）
│   ├── AWS Trainium / Inferentia
│   ├── Meta MTIA
│   └── Microsoft MAIA
├── CPU（通用算力 + AI 协处理）
│   ├── Intel Xeon
│   └── AMD EPYC
├── 代工（最关键的瓶颈环节）
│   ├── TSMC：N4/N3/N2 + CoWoS 先进封装 ★垄断
│   └── Samsung Foundry（落后）
└── 半导体设备
    ├── ASML（EUV 垄断）
    ├── 应用材料 / Lam Research / KLA
```

## 2.2 NVIDIA 深度拆解

### 2.2.1 业务结构（2025 财年）
- 数据中心：占总收入 **88%+**（AI GPU + 网络 Mellanox）
- 游戏：~8%
- 专业可视化、汽车：合计 ~4%

### 2.2.2 收入与利润趋势（数据中心业务）
| 财年 | 数据中心收入 | YoY | 毛利率 |
|---|---|---|---|
| FY2023 | ~150 亿 | +40% | 60%+ |
| FY2024 | ~475 亿 | +217% | 73% |
| FY2025 | ~1150 亿 | +142% | 75% |
| FY2026E | ~1800–2000 亿 | +60–70% | 73–75% |

### 2.2.3 护城河（CUDA 生态）
1. **CUDA**：累计开发者 ~500 万，迁移成本极高
2. **NVLink / NVSwitch**：机架级互联（GB200 NVL72 是系统级解决方案）
3. **网络**：Mellanox 收购后，InfiniBand + Spectrum-X 双套餐
4. **软件栈**：cuDNN、TensorRT、Triton、NIM
5. **系统化**：从卖芯片 → 卖整机柜（DGX/MGX）→ 卖 AI Factory 方案

### 2.2.4 产品节奏（关键日历）
| 产品 | 量产时间 | 制程 | HBM | 备注 |
|---|---|---|---|---|
| H100 | 2023 | 4nm | HBM3 | 训练主力 |
| H200 | 2024 H1 | 4nm | HBM3e | H100 升级 |
| B200/B100 | 2024 Q4 | 4NP | HBM3e 192GB | Blackwell |
| GB200 NVL72 | 2025 H1 | 4NP | HBM3e | 机柜级 ★ |
| GB300 | 2025 H2 | 4NP | HBM3e 288GB | 推理优化 |
| Rubin | 2026 H2 | 3nm | HBM4 | 下一代 |
| Rubin Ultra | 2027 | 3nm | HBM4 | 升级版 |

### 2.2.5 估值水平（参考）
- 当前 P/E ~30–40x，PEG <1（增速覆盖估值）
- 历史区间：景气期 35–60x，下行期 20–30x

## 2.3 ASIC 路线：Broadcom 的崛起

### 2.3.1 ASIC vs GPU 的核心差异

| 维度 | GPU (NVDA) | ASIC (TPU/Trainium) |
|---|---|---|
| 通用性 | 高（训练+推理） | 低（特定模型/工作负载） |
| 单位算力成本 | 高 | 低 30–50% |
| 性能上限 | 高 | 中等 |
| 生态 | CUDA 成熟 | 各家自建 |
| 客户 | 所有人 | 仅自家云 |
| 投资标的 | NVDA / AMD | **Broadcom / Marvell** ★ |

### 2.3.2 Broadcom（AVGO）AI 业务
- AI 收入（FY2024）：~120 亿，占总收入 24%
- AI 收入（FY2025）：~200 亿，占总收入 35%+
- **管理层指引 SAM**：2027 年 600–900 亿美元（来自 3 家超大客户：Google、Meta、字节）
- 最近新增第 4、5 个客户传闻（OpenAI、Apple）
- **核心逻辑**：每家 CSP 的 ASIC 都需要博通的网络 IP 和 ASIC 设计服务

### 2.3.3 ASIC 替代 GPU 的边界
- 推理负载稳定后 → ASIC 性价比突出
- 训练负载多变 → GPU 仍主导
- **结论**：**两者都赢**（推理蛋糕做大，ASIC 拿增量），但 NVDA 份额可能从 90% → 70%

## 2.4 AMD：第二增长极

| 项目 | 数据 |
|---|---|
| MI300X 2024 收入 | ~50 亿 |
| MI325X 2025 收入 | ~80–100 亿（指引） |
| MI350 / MI400 | 2025–2026 接力 |
| 客户 | 微软、Meta、Oracle、X.AI |
| 短板 | ROCm 生态 vs CUDA 仍差距大 |
| 长板 | 单 GPU HBM 容量更大、价格便宜 |

**投资视角**：AMD 是 NVDA 的 beta 票，弹性大但确定性弱。

## 2.5 上游瓶颈：TSMC + HBM + CoWoS

> ⭐ TSMC、ASML、CoWoS 封装链的完整深度内容见 **[第 13 章 上游半导体设备与代工](./13_上游半导体设备与代工.md)**。本节仅做提要。

### 2.5.1 TSMC 在 AI 链中的位置
- 几乎所有先进 AI 芯片的代工方（NVDA、AVGO、AMD、AAPL、Marvell）
- **CoWoS 先进封装**是最大瓶颈：2024 产能 ~32 万片/年，2025 ~70 万片，2026 ~110 万片
- CoWoS 紧张直接限制 GB200 出货
- **投资标的**：TSM（美股 ADR）、台积电（台股 2330）

### 2.5.2 HBM（详见第 3 章）
- HBM3e 主要供给 Blackwell 系列
- HBM4 将供给 Rubin
- SK Hynix > Samsung > Micron 的份额格局

## 2.6 服务器 OEM 与代工

| 公司 | 角色 | 特点 |
|---|---|---|
| Supermicro (SMCI) | AI 服务器先发龙头 | 早期份额最高，2024 会计风波后市占下滑 |
| Dell (DELL) | 企业级 + 主权 AI | 大客户：xAI、CoreWeave |
| HPE | 收购 Juniper 后增强 | 较慢 |
| 工业富联（A 股 601138） | 代工 GB200 NVL72 主力 | NVDA 关键合作伙伴 |
| Quanta（台股 2382） | NVDA GB200 代工 | 台股 AI 主线 |
| Wiwynn（台股 6669） | Meta 服务器代工 | 弹性 |

## 2.7 22 年至今爆发节奏

```
2022.11  ChatGPT 发布
   ↓
2023 Q1  NVDA Q1 财报指引超预期 → 股价启动
   ↓
2023 Q2  H100 排队，CRWV 等 Neocloud 浮现
   ↓
2024     Blackwell 公布，CapEx 进一步上修
   ↓
2024 Q4  GB200 出货推迟（CoWoS 瓶颈）
   ↓
2025 Q1  GB200 NVL72 量产 → 工业富联、Quanta、SMCI 爆发
   ↓
2025 H2  GB300 + ASIC 双线 → AVGO、Marvell 接力
   ↓
2026     Rubin 预期、推理需求成主线
```

**关键观察**：每一次代际切换（H100→B200→GB300→Rubin）都伴随 6–12 个月供应链重新分配，股价波动巨大。

## 2.8 竞争格局总结

| 子环节 | 龙头 | 份额 | 挑战者 | 逻辑 |
|---|---|---|---|---|
| 训练 GPU | NVDA | 90%+ | AMD MI 系列 | CUDA 难撼动 |
| 推理 GPU/ASIC | NVDA + AVGO + 各家 ASIC | 分散化 | — | ASIC 蚕食 |
| AI ASIC 设计 | AVGO | 50%+ | Marvell、Alchip | 客户绑定 |
| AI 服务器代工 | 工业富联、Quanta | 合计 60%+ | SMCI、Wiwynn | 跟随 NVDA |
| 先进制程代工 | TSMC | 90%+ | Samsung、Intel | 工艺壁垒 |
| HBM | SK Hynix | 50%+ | Samsung、Micron | 见第 3 章 |

## 2.9 投资要点小结

**确定性强（卖铲人）**：
- ✅ NVDA：AI 周期的 alpha + beta
- ✅ TSM：所有 AI 芯片的代工方
- ✅ ASML：EUV 垄断

**弹性强（瓶颈/接力）**：
- ⚡ AVGO：ASIC 接力 GPU 故事，2027 SAM 60–90B
- ⚡ Marvell：ASIC 第二选择
- ⚡ 工业富联（A 股）：GB200 代工

**配置型**：
- 🎯 AMD：NVDA 的 beta，看 ROCm 进展
- 🎯 SMCI：估值便宜但有治理风险

**风险**：
- ❌ 单一大客户（OpenAI/微软/Meta）CapEx 削减
- ❌ ASIC 大幅替代 GPU
- ❌ 中国市场出口管制升级
- ❌ 地缘冲突影响台积电

---

**下一章**：`03_存储层_HBM_DRAM_NAND.md`
