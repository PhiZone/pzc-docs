---
title: Phigros
---

# Phigros 玩法规范

Phigros 玩法 Schema 在 PZC 共有基座之上扩展了 Phigros 多判定线判定语义、四种标准音符类型、HUD 槽位绑定以及 RPE 迁移兼容能力。

## 模式声明

```json
{
  "format": "pzc/1",
  "mode": "phigros/1"
}
```

## 核心概念

- **判定线**：以标准 `group` 或 `shape` 节点建模，挂载子音符、可选自定义贴图与滚动通道。
- **音符类型**：`tap`、`hold`（必须指定尾判时刻 `until`）、`drag`（连续扫掠接触判定）与 `flick`（方向速度手势判定）。
- **自定义判定区域**：音符默认继承所属判定线的标准判定几何；声明 `phigros.customHitRegion` 能力后，可配置自定义二维几何判定区与分阶段覆盖（`hit.phases`）。
- **HUD 槽位**：通过 `kind: "hud"` 绑定标准 HUD 元素（`pause`、`combo`、`comboNumber`、`score`、`accuracy`、`bar`、`name`、`level`），支持任意仿射变换、透明度控制或挂载至场景节点。
- **连击状态色**：视觉表达式可读取只读变量 `mode.comboTint`，使自定义判定线或装饰元素与当前 AP/FC 指示色保持同步。

## RPE 谱面迁移

既有 RPE `.pez` / `.zip` / `.json` 谱面（包括 `extra.json` 内置与自定义 GLSL 着色器、视频与独立多 BPM 表）均可通过 `playless-cli migrate-rpe` 转换为规范的 Phigros `.pzp` 包，并通过 `playless-cli diff-rpe` 验证时间轴与自动演奏一致性。

## 权威玩法 Schema

受支持的可选能力、音符类型、HUD 槽位、判定动作、评级枚举与 `mode.*` 只读变量均由源码自动导出，详见 [玩法 Schema：`phigros`](/zh-CN/generated/reference/modes/phigros)；可直接用于机器校验的 Draft 2020-12 JSON Schema 位于 [`/schema/modes/phigros-v1.schema.json`](/schema/modes/phigros-v1.schema.json)。
