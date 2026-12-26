---
title: 最小合法谱面
---

# 最小合法谱面

本页展示一份面向 Phigros 玩法的最小合法 PZC 谱面、基本路径约束及常用 `playless-cli` 校验与打包命令。

## 最小 `.pzc.json` 示例

```json
{
  "format": "pzc/1",
  "mode": "phigros/1",
  "music": "song",
  "meta": {
    "title": "Example Track",
    "artist": "Composer",
    "authors": ["Charter"],
    "level": "IN Lv.12"
  },
  "assets": {
    "song": { "kind": "audio", "path": "audio/song.ogg" }
  },
  "timing": {
    "tempo": 120
  },
  "nodes": [
    {
      "id": "line_0",
      "kind": "group",
      "transform": { "position": [0, -200] }
    },
    {
      "id": "note_0",
      "kind": "note",
      "parent": "line_0",
      "type": "tap",
      "at": { "beat": 4 },
      "transform": { "position": [0, 0] }
    }
  ]
}
```

## 标识符与路径约束

- **标识符**（节点 `id`、资产键、变量名、状态名）：须满足 `^[A-Za-z_][A-Za-z0-9_]*$`；节点 `id` 不可使用保留名 `self`、`stage`、`hit`。
- **资产路径**：须为相对于包根目录的 POSIX 路径（使用 `/` 分隔），禁止首尾斜杠、空路径段、`.`、`..`、`\`、`:` 及控制字符。
- **严格 JSON 解析**：禁止对象重复键；整数字段拒绝浮点数及超出安全整数范围 `[-2^53 + 1, 2^53 - 1]` 的数值。

## 使用 `playless-cli` 校验与打包

```bash
# 校验语法、Schema、表达式与所有引用资产文件
playless-cli check-chart chart.pzc.json --require-assets

# 打包为单文件 .pzp 分发包
playless-cli pack --chart chart.pzc.json --out chart.pzp

# 查看包清单预算并验证 BLAKE3 完整性
playless-cli inspect-package chart.pzp
playless-cli verify-package chart.pzp

# 将传统 RPE 压缩包（.pez/.zip）迁移为 PZC（.pzp）
playless-cli migrate-rpe --chart legacy.pez --pzp migrated.pzp
```

## JSON Schema（Draft 2020-12）

与本站同步发布的完整源码生成 Draft 2020-12 JSON Schema 如下：

- 基础谱面 Schema（`pzc/1`）：[`/schema/pzc-v1.schema.json`](/schema/pzc-v1.schema.json)
- Phigros 玩法 Schema（`phigros/1`）：[`/schema/modes/phigros-v1.schema.json`](/schema/modes/phigros-v1.schema.json)
- 分发包清单 Schema（`pzp/1`）：[`/schema/pzp-manifest-v1.schema.json`](/schema/pzp-manifest-v1.schema.json)
- 分发包完整性清单 Schema（`blake3`）：[`/schema/pzp-integrity-v1.schema.json`](/schema/pzp-integrity-v1.schema.json)
