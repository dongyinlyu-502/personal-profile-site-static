---
title: "Intel Financial Analysis & Valuation Model"
description: "基于 Excel 搭建的 Intel Corporation 财务分析与估值模型，覆盖 FY2020-FY2025 历史三大报表，并预测 FY2026E-FY2030E 的经营恢复路径和估值区间。"
date: "2026-06-01"
techStack: ["Excel", "财务建模", "DCF估值", "财报分析", "敏感性分析"]
coverImage: "/projects/intel/01-model-structure.png"
---

# Intel Financial Analysis & Valuation Model

这是一个基于 Excel 搭建的 Intel Corporation 财务分析与估值模型。模型覆盖 FY2020 至 FY2025 的历史财务数据，并进一步预测 FY2026E 至 FY2030E 的经营表现和估值区间。项目目标不是简单整理财务数据，而是把公开年报、SEC 10-K 财务报表、行业假设和估值逻辑整合成一个可追踪、可解释、可调整的分析模型。

![Intel 模型结构](/projects/intel/01-model-structure.png)

## 项目背景

Intel 处在盈利修复、制造投入和业务转型交织的阶段，仅看单年利润或股价表现很难判断公司的真实财务状态。因此，我搭建了一个完整的 Excel 模型，用来回答三个核心问题：

- Intel 在 FY2020-FY2025 期间的盈利能力、成本结构和现金流发生了什么变化？
- 如果公司收入、毛利率和资本开支逐步恢复，FY2026E-FY2030E 的自由现金流可能如何变化？
- 在 DCF 和相对估值框架下，Intel 的企业价值、股权价值和隐含股价区间大致处于什么水平？

## 模型结构

工作簿包含 9 个模块：Cover、Income Statement、Balance Sheet、Cash Flow Statement、Financial Performance (P&L)、Financial Position (BS)、Valuation Analysis、Main Assumptions Reference 和 Financial Analysis。

模型首先整理 Intel FY2020-FY2025 的三大财务报表，然后通过公式联动构建盈利能力分析、资产负债表比率分析、现金流预测和估值模块。关键预测假设集中放在 assumptions reference 中，包含收入增长、COGS 占收入比例、SG&A、D&A、CapEx、税率、营运资本和 EBIT Margin 等变量，并附有 rationale 与公开来源，方便审阅和调整。

![Intel P&L 分析预览](/projects/intel/02-pnl-analysis-preview.png)

## 核心分析

P&L 模块展示 Intel 的收入、毛利、经营利润、EBITDA、EBIT、净利润率和自由现金流变化。模型显示公司 FY2020-FY2025 期间经历了明显的盈利重置：收入从 779 亿美元下降到 529 亿美元，毛利率从 56.0% 压缩到 34.8%，EBIT Margin 从 30.4% 转为负值。这个模块帮助判断公司当前仍处在 turnaround 阶段，而不是已经回到正常盈利水平。

![Intel 财务比率分析预览](/projects/intel/03-ratio-analysis-preview.png)

财务比率模块从资产负债表出发，计算 current ratio、quick ratio、cash ratio、debt-to-equity、debt ratio、equity ratio 和 net debt 等指标。该模块不仅展示数字变化，也配套文字解释，用于判断 Intel 的流动性、偿债能力和资本结构。FY2025 中，current ratio 回升至 2.02x，quick ratio 回升至 1.65x，显示短期流动性较 FY2024 明显改善。

![Intel DCF 估值预览](/projects/intel/04-valuation-preview.png)

## 估值方法

估值模块采用 Income Approach / DCF 方法，预测 FY2026E-FY2030E 的收入、EBITDA、EBIT、税后经营利润、资本开支、营运资本变化和 unlevered free cash flow，并通过 WACC 和 terminal growth 计算企业价值。同时，模型也加入 EV/EBITDA 与 EV/Sales 相对估值，用来交叉验证 DCF 结果，并形成隐含股价区间。

## 我的工作

- 整理并标准化 Intel FY2020-FY2025 的利润表、资产负债表和现金流量表数据
- 搭建 P&L 分析模型，计算收入增长、毛利率、营业利润率、净利率、EBITDA、EBIT 和自由现金流
- 构建资产负债表分析模块，评估流动性、偿债能力、杠杆水平和资本结构变化
- 设计 FY2026E-FY2030E 的经营预测假设，并为关键假设补充 rationale 与公开来源
- 使用 DCF、EV/EBITDA 和 EV/Sales 方法估算企业价值、股权价值和隐含股价区间
- 加入敏感性分析，测试 WACC、terminal growth 和估值倍数变化对最终股价的影响
- 将数字输出与文字分析结合，使模型不仅能计算结果，也能解释背后的商业含义

## 技术与方法

**工具：** Excel  
**方法：** Financial Statement Analysis、Ratio Analysis、DCF Valuation、Comparable Multiples、Scenario Forecasting、Sensitivity Analysis、SEC Filing Analysis  
**分析对象：** Intel Corporation (NASDAQ: INTC)  
**时间范围：** FY2020-FY2025 historicals, FY2026E-FY2030E forecast

## 项目价值

这个项目展示了我将公开财务数据转化为结构化投资分析模型的能力。相比单纯的文字分析，这个模型把数据来源、财务报表、关键假设、预测逻辑、估值方法和结论全部放在同一个 Excel 工作簿中，便于审阅、调整和复核。它体现了我在财务建模、公司估值、商业分析和投资判断方面的综合能力。
