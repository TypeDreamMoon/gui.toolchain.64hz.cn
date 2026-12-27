---
title: "Overview"
description: "DreamGUI is a 3D UI plugin for Unreal Engine 5.8 — widgets are UObjects with a rect, a pivot and anchors in a tree, batched by a canvas, on the screen or standing in the level."
---

DreamGUI is a UI system for Unreal Engine 5.8. A widget here is a `UObject` with a rect, a pivot and anchors,
arranged into a tree; a canvas (`UDreamCanvas`) batches the whole tree into as few draw calls as it can. That is
Unity's uGUI shape rather than Slate's.

The shape buys three things UMG cannot do as directly:

- **UI in the world.** A canvas can render in screen space or sit on a surface in the level, at any angle, lit or
  unlit, with correct hit testing either way.
- **A tree that is a class.** A UI tree is authored in a widget Blueprint (`UDreamWidgetBlueprint`) and reused by
  subclassing and by nesting one widget class inside another tree — the way UMG's widget Blueprints work. The tree can
  also be written as text: a `.dui` file is the source of a widget Blueprint, and the designer writes its edits back
  into it.
- **Per-widget perspective.** A widget can establish a perspective its subtree is foreshortened into, the way CSS
  `perspective` works.

It costs you Slate's ecosystem: none of UMG's widgets, styles or bindings apply. DreamGUI has a control library of its
own whose names deliberately follow UMG's, and where a name could not be kept the reason is written down (see
[How it differs from UMG and from upstream](/en/docs/start/about)).

| | |
| --- | --- |
| Plugin version | `1.1.0` · [Release notes](/en/docs/plugin/changelog/1.1.0) · [Upgrade from 1.0.0](/en/docs/guides/upgrading) |
| Engine | Unreal Engine `5.8`, from source or the Epic Games Launcher. See [Engine versions](/en/docs/guides/platforms#engine-versions) for earlier compile checks. |
| Platform | Win64 for automation and release checks. See [Platforms](/en/docs/guides/platforms) for previous Android handset and Quest 3 tests. |
| Runtime modules | `DreamGUIRenderer`, `DreamGUI`, `DreamGUIInput`, `DreamGUIControls`, `DreamGUIExtensions` and `DreamGUISamples` load at `PostConfigInit`. `DreamTween`, `DreamGUIXR` and `DreamGUINiagara` load at `Default`. |
| `UncookedOnly` modules | `DreamGUIEditor` and `DreamGUIK2Nodes` load at `PreDefault`. `DreamGUIPsd` and `DreamGUINiagaraEditor` load at `Default`. |
| Editor module | `DreamGUITests` loads at `PostEngineInit`. |
| Plugin dependencies | The descriptor enables `EnhancedInput`, `Niagara` and `SQLiteCore`. `DreamLoc` is optional. |
| Source files | `.dui`, under a project's or a plugin's `DreamSource/UI/` folder (an older project's `DUI/` is still read) |
| Project settings | *Project Settings ▸ Plugins ▸ Dream GUI* and *Project Settings ▸ Plugins ▸ DreamUI* |
| License | MIT |
| Origin | A fork of [LGUI / LexUI](https://github.com/liufei2008/LGUI) by Lex Liu — not a drop-in replacement for it |

## At a glance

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

`Root` is anchored to all four corners with no inset, so it fills whatever it is added to; `+ Overlay` makes it stack
its children; `Greeting` is a 600 × 60 text, and its two `@slot` lines are what it asks of the Overlay above it:
centred both ways. Point a widget Blueprint's *Source File* at this file and compile, and it is a class you can add to
the viewport or drag into a level — step by step in [Your first screen](/en/docs/start/first-screen).

## Where to start

  - [Getting started](/en/docs/start/installation) — Install, your first screen, where things live in a project, the everyday authoring loop.
  - [Concepts](/en/docs/concepts/widgets) — Widgets, canvases, world space, widget Blueprints, layout, text, rendering, input, animation.
  - [The .dui language](/en/docs/dui/overview) — Nodes and values, slots and components, styles, use, components, view models, bindings, if and for, rows, timelines, write-back.
  - [Controls](/en/docs/controls) — Buttons, toggles, sliders, lists, dialogs, tab views... plus style sheets and the member-by-member UMG comparison.
  - [Spatial UI](/en/docs/plugin/guides/spatial-interaction) — Attach interactive zones to an object and edit them in [3D Designer](/en/docs/plugin/tools/spatial-designer).
  - [DreamGUI Profiler](/en/docs/plugin/tools/profiler-panel) — Record an interaction and inspect individual frames.
  - [Visual states](/en/docs/plugin/language/visual-states) and [Motion](/en/docs/plugin/concepts/motion) let a component respond to data and move between layouts.
  - [Component Studio](/en/docs/plugin/tools/component-studio) previews and compares two instances. [Runtime Inspector](/en/docs/plugin/tools/runtime-inspector) follows live input and binding updates.
  - [XR panels](/en/docs/plugin/guides/xr-panels) — Mount a panel on a wrist or in space and interact by ray, touch or gaze.
  - [Smart World](/en/docs/plugin/guides/smart-world) adapts large sets of markers to distance and interaction.
  - [Design import](/en/docs/plugin/tools/design-import) brings in Figma and PSD sources. [Multilingual text](/en/docs/plugin/guides/text-production) checks labels and prepares glyph packs.
  - [Tools](/en/docs/tools/designer) — The designer, the VS Code extension, debugging commands, the test suite, benchmarks, scripting, AI agents and the DreamMCP endpoint.
  - [Migration](/en/docs/guides/migration) covers legacy assets. [Upgrading](/en/docs/guides/upgrading) covers changes since 1.0.0 and the older development builds.
  - [Networking and multiplayer](/en/docs/plugin/guides/networking) — UI only where a local player sees it: dedicated and listen servers, the play-in-editor net modes, the warning a server world gives.
  - [Packaging and platforms](/en/docs/guides/fonts-and-packaging) — Shipping fonts, colour emoji and ICU data with a game; which platforms have actually run.
  - [Importing layered documents](/en/docs/plugin/guides/layered-document-import) — A .psd or .psb as a DreamUI widget: what each layer becomes, naming conventions, fonts, importing again.
  - [Common pitfalls](/en/docs/plugin/guides/pitfalls) — Things that look like bugs and are not: tweens on one property, angle conventions, raycast targets, style overrides, fonts, effects inside groups, and where UMG's names differ.
  - [Property meta tags](/en/docs/plugin/guides/property-meta) — The `DreamGUI_` tags that place a property in the details panels, hide it or pick its control; how an extension's classes use them.
  - [Diagnostics](/en/docs/diagnostics) — Every .dui diagnostic is a DUInnnn code, in eight families by stage.
  - [API reference](/en/docs/reference) — Per-class property and function reference printed from reflection, each page ending with its UMG comparison.
  - [Changelog](/en/docs/changelog) — What changed in each version.
