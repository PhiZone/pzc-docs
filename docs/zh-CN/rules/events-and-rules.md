---
title: 动画器、事件与规则
---

# 动画器、事件与规则

## 成组动画器（`animators`）

动画器可面向一组目标节点（如同一判定线下的音符集合或按标签筛选的节点簇）施加参数化变换，并读取目标绑定变量（`deltaBeat`、`distance`、`index`、`progress`、`base.<prop>`、`value`）。该机制可以声明式表达波浪、扇形、非线性变速等高密度演出，无需为每个音符复制大量关键帧。

## 定点事件与视觉信号（`events`）

根字段 `events` 在固定 `TimeSpec` 时刻触发并广播命名的**视觉信号**（`signal.<name>`）。视觉属性与后处理着色器可查询：

- `signal.<name>.seen`：当前求值时刻之前是否已触发过该信号。
- `signal.<name>.age`：距离最近一次触发经过的真实秒数。
- `signal.<name>.count`：截至当前时刻累计触发次数。

## 确定性规则引擎（`rules`）

谱面可通过四项结构化原语扩展玩法计分与输入响应：

1. **规则状态（`rules.state`）**：强类型状态变量（`int`、`bool`），仅允许由规则钩子修改。
2. **输入门控（`rules.gates`）**：按条件区域与动作掩码（`deny: [...]`，由 `PzcModeSchema::hit_actions()` 校验）在激活期间屏蔽特定触控动作，并支持配置释放时机（`onExit`、`onLift`、`onAbsent`）。
3. **规则钩子（`rules.hooks`）**：在音符完成判定（`on: "judged"`，支持 `set`、`add`、`emit`）或分数上穿阈值（`on: "scoreCrossedUp"`，仅支持 `emit`）时触发，支持 `once` 去重、`priority` 与 `when` 条件谓词。
4. **自定义谱面得分（`rules.score`）**：基于 `baseScore` 与 `state.*` 计算自定义整数 `chartScore`。

由于规则闭包静态隔离了所有纯视觉信号，离线回放校验（`playless-gameplay`）在任意刷新率与渲染后端下均可精确复现一致分数与状态快照。
