---
title: 节点、几何与路径
---

# 节点、几何与路径

PZC 采用层级化的场景树模型，所有坐标定义在逻辑**设计单位（`du`）**中，与物理屏幕分辨率解耦。

## 舞台与画幅策略（`stage`）

逻辑舞台定义设计尺寸与纵横比约束策略：

- **默认区间**：将有效舞台限制在 `[1:1, 16:9]` 之间，外侧留白区域可由背景层填充。
- **连续区间**：通过 `minAspect` 与 `maxAspect` 表达式或比例指定自定义范围。
- **离散比例集**：通过 `aspects` 指定严格允许的画幅列表。

表达式可在全局读取 `viewport.aspect`，并在舞台解算后读取 `stage.width` 与 `stage.height`。

## 场景节点（`nodes`）

每个节点具备唯一 `id`、可选父节点 `parent`、仿射变换 `transform`（`position`、`rotation`、`scale`、`anchor`、`skewX`）、图层深度 `zIndex`、`visible`、`opacity` 与 `tint`：

| 节点 `kind`  | 用途                                                                           |
| :----------- | :----------------------------------------------------------------------------- |
| `group`      | 空间容器与变换锚点（如判定线、镜头节点）                                       |
| `note`       | 玩法定义的音符节点，含 `type`、`at`、可选 `until` 及玩法扩展载荷               |
| `shape`      | 矢量图形节点，引用根 `shapes.<id>` 并配置填充/描边样式                         |
| `image`      | 静态或动态（`gif`/`apng`）图片节点，配置 `source`、`size` 与 `fit`             |
| `sprite`     | 帧图集精灵节点（`sheet.frames`），支持 `playback` 播放控制                     |
| `video`      | 同步视频播放节点，支持 `playback.progress`（默认 `autoProgress` 或自定义曲线） |
| `text`       | 排版文本节点，支持字体选择、对齐、富文本段及沿路径排布                         |
| `hud`        | 玩法定义的 HUD 槽位（`slot` 由 `PzcModeSchema::hud_slots()` 校验）             |
| `adjustment` | 深度区间（`range: [minZ, maxZ]`）后处理调整层                                  |

## 矢量形状、布尔区域与路径（`shapes`）

根字段 `shapes` 声明局部空间下的复用几何原语（`empty`、`plane`、`strip`、`halfPlane`、`rect`、`circle`、`polygon`、`path`、`strokePath`、`use`）与布尔组合器（`union`、`intersect`、`subtract`、`xor`），服务于三类场景：

1. **矢量绘制与蒙版**：直接由 `shape` 节点渲染或作为裁剪蒙版。
2. **二维布尔判定区域**：通过 `place(shape, node.<id>.world)` 放置到舞台空间，并使用 `union`、`intersect`、`subtract`、`xor` 组合精确的几何命中判定（`contains(region, pt)`）。
3. **参数与弧长路径查询**：通过 `pointAt`、`pointAtLength`、`tangentAtLength`、`length` 驱动沿路径运动与曲线排版。
