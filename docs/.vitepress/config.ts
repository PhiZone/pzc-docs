import { defineConfig, type DefaultTheme } from "vitepress";

const base = (process.env.VITEPRESS_BASE ?? "/pzc-docs/").replace(/\/?$/, "/");
const schemaLink = `${base}schema/pzc-v1.schema.json`;

const enSidebar: DefaultTheme.Sidebar = [
  {
    text: "Introduction",
    items: [
      { text: "Format Overview", link: "/introduction/overview" },
      { text: "Versioning & Compatibility", link: "/introduction/versioning" },
    ],
  },
  {
    text: "Quick Start",
    items: [{ text: "Minimal Valid Chart", link: "/quick-start/minimal-chart" }],
  },
  {
    text: "Core Specification",
    items: [
      { text: "Timing & Rational Beats", link: "/core/timing" },
      { text: "Properties & Channels", link: "/core/properties-and-channels" },
      { text: "Expression Language", link: "/core/expressions" },
    ],
  },
  {
    text: "Scene, Media & Effects",
    items: [
      { text: "Nodes, Geometry & Paths", link: "/scene/nodes-and-geometry" },
      { text: "Media, Masks & Post-FX", link: "/scene/media-and-effects" },
    ],
  },
  {
    text: "Animation & Rules",
    items: [{ text: "Animators, Events & Rules", link: "/rules/events-and-rules" }],
  },
  {
    text: "Game Modes",
    items: [{ text: "Phigros", link: "/modes/phigros" }],
  },
  {
    text: "Reference",
    items: [
      { text: "Easing Curves", link: "/generated/reference/easings" },
      { text: "Expression Symbols", link: "/generated/reference/expressions" },
      { text: "WGSL Post-FX Interface", link: "/generated/reference/post-fx-abi" },
      { text: "Mode Schema: phigros", link: "/generated/reference/modes/phigros" },
    ],
  },
];

const zhSidebar: DefaultTheme.Sidebar = [
  {
    text: "概述",
    items: [
      { text: "格式总览", link: "/zh-CN/introduction/overview" },
      { text: "版本与多玩法兼容", link: "/zh-CN/introduction/versioning" },
    ],
  },
  {
    text: "快速开始",
    items: [{ text: "最小合法谱面", link: "/zh-CN/quick-start/minimal-chart" }],
  },
  {
    text: "核心规范",
    items: [
      { text: "时序与有理拍", link: "/zh-CN/core/timing" },
      { text: "属性与通道模型", link: "/zh-CN/core/properties-and-channels" },
      { text: "表达式语言", link: "/zh-CN/core/expressions" },
    ],
  },
  {
    text: "场景、媒体与特效",
    items: [
      { text: "节点、几何与路径", link: "/zh-CN/scene/nodes-and-geometry" },
      { text: "媒体、蒙版与后处理", link: "/zh-CN/scene/media-and-effects" },
    ],
  },
  {
    text: "动画与规则引擎",
    items: [{ text: "动画器、事件与规则", link: "/zh-CN/rules/events-and-rules" }],
  },
  {
    text: "玩法规范",
    items: [{ text: "Phigros", link: "/zh-CN/modes/phigros" }],
  },
  {
    text: "参考文档（英文）",
    items: [
      { text: "缓动曲线表", link: "/zh-CN/generated/reference/easings" },
      { text: "表达式符号与函数表", link: "/zh-CN/generated/reference/expressions" },
      { text: "WGSL 后处理接口", link: "/zh-CN/generated/reference/post-fx-abi" },
      { text: "玩法 Schema：phigros", link: "/zh-CN/generated/reference/modes/phigros" },
    ],
  },
];

export default defineConfig({
  base,
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,

  markdown: {
    math: true,
  },

  head: [["meta", { name: "theme-color", content: "#38bdf8" }]],

  themeConfig: {
    search: {
      provider: "local",
      options: {
        locales: {
          "zh-CN": {
            translations: {
              button: {
                buttonText: "搜索文档",
                buttonAriaLabel: "搜索文档",
              },
              modal: {
                noResultsText: "未找到相关结果",
                resetButtonTitle: "清除查询条件",
                footer: {
                  selectText: "选择",
                  navigateText: "切换",
                  closeText: "关闭",
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: "github", link: "https://github.com/PhiZone/pzc-docs" }],
  },

  locales: {
    root: {
      label: "English",
      lang: "en-US",
      title: "PZC Docs",
      description: "Official PhiZone Chart format specification and reference.",
      themeConfig: {
        nav: [
          { text: "Guide", link: "/introduction/overview" },
          { text: "Modes", link: "/modes/phigros" },
          { text: "Reference", link: "/generated/reference/expressions" },
          {
            text: "v1",
            items: [
              { text: "Versioning Policy", link: "/introduction/versioning" },
              {
                text: "JSON Schema",
                link: schemaLink,
                target: "_blank",
              },
            ],
          },
          { text: "playless", link: "https://github.com/PhiZone/playless" },
        ],
        sidebar: enSidebar,
        editLink: {
          pattern: "https://github.com/PhiZone/pzc-docs/edit/main/docs/:path",
          text: "Edit this page on GitHub",
        },
        footer: {
          message: "Released under the MPL-2.0 License.",
          copyright: "Copyright © PhiZone Contributors",
        },
      },
    },
    "zh-CN": {
      label: "简体中文",
      lang: "zh-CN",
      title: "PZC 格式文档",
      description: "PhiZone Chart 官方谱面格式规范与参考文档。",
      themeConfig: {
        nav: [
          { text: "指南", link: "/zh-CN/introduction/overview" },
          { text: "玩法规范", link: "/zh-CN/modes/phigros" },
          { text: "参考文档", link: "/zh-CN/generated/reference/expressions" },
          {
            text: "v1",
            items: [
              { text: "版本与兼容策略", link: "/zh-CN/introduction/versioning" },
              {
                text: "JSON Schema",
                link: schemaLink,
                target: "_blank",
              },
            ],
          },
          { text: "playless", link: "https://github.com/PhiZone/playless" },
        ],
        sidebar: zhSidebar,
        outline: {
          label: "本页目录",
        },
        docFooter: {
          prev: "上一页",
          next: "下一页",
        },
        lastUpdated: {
          text: "最后更新于",
        },
        returnToTopLabel: "返回顶部",
        sidebarMenuLabel: "菜单",
        darkModeSwitchLabel: "外观",
        editLink: {
          pattern: "https://github.com/PhiZone/pzc-docs/edit/main/docs/:path",
          text: "在 GitHub 上编辑此页",
        },
        footer: {
          message: "基于 MPL-2.0 协议发布。",
          copyright: "Copyright © PhiZone Contributors",
        },
      },
    },
  },
});
