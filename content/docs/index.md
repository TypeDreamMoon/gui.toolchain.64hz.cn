---
title: "概览"
description: "DreamGUI 是 Unreal Engine 5.8 的 3D UI 插件：控件是挂在树上、带矩形、轴心和锚点的 UObject，由画布合批绘制，可以铺在屏幕上，也可以立在关卡里。"
---

DreamGUI 是 Unreal Engine 5.8 的一套 UI 系统。它的一个控件是一个 `UObject`：有一个矩形、一个轴心（pivot）和一组锚点，挂在一棵树上；整棵树由一块画布（`UDreamCanvas`）合批，尽量少地变成 draw call。这是 Unity uGUI 的形状，而不是 Slate 的。

这个形状换来三件 UMG 做不直接的事：

- **UI 在世界里。** 画布可以画在屏幕空间，也可以贴在关卡里任意角度的面上，受光或不受光，两种情况下命中测试都是对的。
- **一棵树就是一个类。** UI 树写在控件蓝图（`UDreamWidgetBlueprint`）里，靠子类化、以及把一个控件类嵌进另一棵树来复用 —— 和 UMG 的控件蓝图是同一种做法。树也可以写成文本：一个 `.dui` 文件就是一个控件蓝图的源码，设计器的改动写回这个文件。
- **逐控件的透视。** 一个控件可以建立一个透视，它的子树按这个透视缩短，就像 CSS 的 `perspective`。

代价是 Slate 的生态用不上：UMG 的控件、样式和绑定在这里都不适用。DreamGUI 有自己的一整套控件，名字刻意沿用 UMG 的叫法，叫不了同名的地方都写明了原因（见[它和 UMG、和上游有什么不同](/docs/start/about)）。

| | |
| --- | --- |
| 插件版本 | `1.1.0` · [发行说明](/docs/plugin/changelog/1.1.0) · [从 1.0.0 升级](/docs/guides/upgrading) |
| 引擎 | Unreal Engine `5.8`，可用源码版或 Epic Games Launcher 安装版。较早版本的编译记录见[引擎版本](/docs/guides/platforms#engine-versions)。 |
| 平台 | 自动化测试和发布检查在 Win64 上运行。此前在 Android 手机和 Quest 3 上的测试见[平台说明](/docs/guides/platforms)。 |
| 运行时模块 | `DreamGUIRenderer`、`DreamGUI`、`DreamGUIInput`、`DreamGUIControls`、`DreamGUIExtensions` 和 `DreamGUISamples` 在 `PostConfigInit` 阶段加载。`DreamTween`、`DreamGUIXR` 和 `DreamGUINiagara` 在 `Default` 阶段加载。 |
| `UncookedOnly` 模块 | `DreamGUIEditor` 和 `DreamGUIK2Nodes` 在 `PreDefault` 阶段加载。`DreamGUIPsd` 和 `DreamGUINiagaraEditor` 在 `Default` 阶段加载。 |
| 编辑器模块 | `DreamGUITests` 在 `PostEngineInit` 阶段加载。 |
| 插件依赖 | 描述文件会启用 `EnhancedInput`、`Niagara` 和 `SQLiteCore`。`DreamLoc` 可选。 |
| 源文件 | `.dui`，位于项目或插件的 `DreamSource/UI/` 文件夹下（旧项目的 `DUI/` 仍会被读取） |
| 项目设置 | *Project Settings ▸ Plugins ▸ Dream GUI* 与 *Project Settings ▸ Plugins ▸ DreamUI* |
| 许可证 | MIT |
| 来历 | Lex Liu 的 [LGUI / LexUI](https://github.com/liufei2008/LGUI) 的分叉，不是它的直接替代品 |

## 一眼看上去 [#at-a-glance]

```dui
class /Game/UI/WBP_Hello

Widget Root {
    AnchorData.AnchorMin = (0, 0)
    AnchorData.AnchorMax = (1, 1)
    AnchorData.SizeDelta = (0, 0)
    + Overlay {}

    Text Greeting {
        AnchorData.SizeDelta = (600, 60)
        Text     = "Hello, DreamGUI"
        FontSize = 32
        HAlign   = Center
        @slot HorizontalAlignment = Center
        @slot VerticalAlignment   = Center
    }
}
```

`Root` 锚定在四个角上、不留边，所以它铺满它被加进去的东西；`+ Overlay` 让它把子节点叠在一起排布；`Greeting` 是一段 600 × 60 的文本，`@slot` 两行是它对上层 Overlay 提的要求：水平、垂直都居中。把一个控件蓝图的 *Source File* 指向这个文件、编译，它就是一个能加到视口、也能拖进关卡的类 —— 完整的一步一步在[第一个界面](/docs/start/first-screen)。

## 从哪里开始 [#where-to-start]

  - [快速上手](/docs/start/installation) — 安装、第一个界面、项目里的目录结构、日常的创作循环。
  - [核心概念](/docs/concepts/widgets) — 控件、画布、世界空间、控件蓝图、布局、文本、渲染、输入、动画。
  - [.dui 语言](/docs/dui/overview) — 节点与值、插槽与组件、样式、use、组件、视图模型、绑定、if 与 for、rows、时间轴、写回。
  - [控件库](/docs/controls) — 按钮、开关、滑条、列表、对话框、标签页……以及样式表和与 UMG 的逐项对照。
  - [Spatial UI](/docs/plugin/guides/spatial-interaction) — 将交互区域附加到对象上，并在 [3D Designer](/docs/plugin/tools/spatial-designer) 中编辑它们。
  - [DreamGUI Profiler](/docs/plugin/tools/profiler-panel) — 录制一次交互并检查各个帧。
  - [Visual states](/docs/plugin/language/visual-states) 和 [Motion](/docs/plugin/concepts/motion) 让组件能够响应数据并在不同布局之间切换。
  - [Component Studio](/docs/plugin/tools/component-studio) 可预览并比较两个实例。[Runtime Inspector](/docs/plugin/tools/runtime-inspector) 跟踪实时输入和绑定更新。
  - [XR 面板](/docs/plugin/guides/xr-panels)可固定在手腕上或悬浮在空中，支持射线、触摸和注视操作。
  - [Smart World](/docs/plugin/guides/smart-world) 根据距离和交互调整大量标记。
  - [Design import](/docs/plugin/tools/design-import) 引入 Figma 和 PSD 源文件。[Multilingual text](/docs/plugin/guides/text-production) 检查标签并准备字形包。
  - [工具](/docs/tools/designer) — 设计器、VS Code 扩展、调试命令、测试套件、基准测试、脚本、AI 代理以及 DreamMCP 端点。
  - [迁移指南](/docs/guides/migration)介绍旧版资产的处理方式。[升级指南](/docs/guides/upgrading)介绍 1.0.0 之后的变化以及更早的开发版之间如何升级。
  - [网络与多人游戏](/docs/plugin/guides/networking) — UI 仅在本地玩家可见之处：专用服务器与监听服务器、编辑器中运行（PIE）的网络模式，以及服务器世界给出的警告。
  - [打包与平台](/docs/guides/fonts-and-packaging) — 字体、彩色 emoji、ICU 数据怎么随游戏发出去；哪些平台真的跑过。
  - [导入分层文档](/docs/plugin/guides/layered-document-import) — 把 .psd 或 .psb 导成 DreamUI 控件：每种图层变成什么、命名约定、字体、再次导入。
  - [常见陷阱](/docs/plugin/guides/pitfalls) —— 看起来像 bug 但其实不是的情况：对单个属性使用补间、角度约定、射线检测目标、样式覆盖、字体、组内的效果，以及 UMG 名称不同之处。
  - [属性的 meta 标签](/docs/plugin/guides/property-meta) — 决定属性在细节面板里放在哪、是否隐藏、用什么控件的 `DreamGUI_` 标签；扩展的类怎么用。
  - [诊断](/docs/diagnostics) — 每条 .dui 诊断都是一个 DUInnnn 代码，按阶段分为八族。
  - [API 参考](/docs/reference) — 从反射生成的逐类属性与函数参考，每页末尾附与 UMG 的对照。
  - [更新日志](/docs/changelog) — 每个版本改了什么。
