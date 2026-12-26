---
title: 媒体、蒙版与后处理
---

# 媒体、蒙版与后处理

## 资产声明与媒体播放（`assets`）

所有外部资源均需在根字段 `assets` 中显式声明 `kind`（`audio`、`image`、`video`、`font`、`shader`）。打包阶段会核对图像文件头与扩展名一致性；动态 `.gif`/`.apng` 贴图会被解码为确定性帧图集。

视频节点提供 `playback.progress` 属性，默认绑定至 `autoProgress`（按片段时长自动积分的归一化进度），也支持关键帧与表达式任意控制快放、倒放与定格。

## 裁剪与图层蒙版

节点可附加 `masks` 列表（支持 `clip`、`mask`、`alpha`、`luma`），引用矢量区域或源节点在不影响底层音符判定几何的前提下进行裁剪或蒙版混合。

## 沙箱化 WGSL 后处理（`effects`）

PZC **不包含由实现自行定义的内置滤镜**。所有后处理特效均以 `.wgsl` 片元着色器形式随谱面包显式分发，确保在任何兼容运行时与 GPU 后端呈现一致画面。

每个着色器模块在编译前均需通过 WGSL 后处理 ABI 静态安全校验：

- 单一入口点：`@fragment fn fs_main(@location(0) uv: vec2<f32>) -> @location(0) vec4<f32>`。
- 严格 4 组绑定（`@group(0)`–`@group(2)`：`globals`、`src_tex`、`src_sampler`、`fx`）。
- 禁止 `discard`、storage buffer、push constants、`override` 与无界循环，并对静态表达式开销与纹理采样次数施加预算上限。
- `assets.<id>.inputs` 中声明的 uniform 参数按确定性标量规则打包至 `fx.params: array<vec4<f32>, 16>`（共 64 个 `f32` 标量）。

完整绑定布局、标量打包规则与默认静态校验预算见自动生成的 [WGSL 后处理接口参考](/zh-CN/generated/reference/post-fx-abi)。
