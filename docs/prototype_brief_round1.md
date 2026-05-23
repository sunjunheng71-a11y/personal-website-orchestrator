# 像素小世界 — 个人网站原型 Round 1 设计简报

> 面向 Codex 的可执行原型规格。阅读对象：前端开发 agent（Codex），审查者：Claude Code（UX/架构审查），验收者：Hermes（主控）。
>
> 状态：draft · 版本：v1.0 · 关联 Work Order：`work_orders/2026-05-23_prototype_round1.md`

---

## 0. 核心定位（一句话）

**像素风个人介绍网站——展示用，不是 AI 工具。**

用户是"走进一个像素小世界"来了解你，不是"操作一个界面"。所有终端/屏幕元素只是像素装饰（CSS 动画闪烁字符），不是真实终端。没有输入框、没有命令、没有聊天。

---

## 1. 推荐布局：5 段纵向场景

页面是一个纵向滚动的像素世界，每个 `<section>` 是一个"房间/场景"。自上而下顺序：

| 序号 | 场景名 | 视觉隐喻 | 内容职责 |
|------|--------|----------|----------|
| 0 | **Home（首屏）** | 像素工作室桌面 | 你是谁 + 一句话介绍 + 角色像素形象 |
| 1 | **About** | 角色信息面板/档案室 | 个人简介、技能、经历 |
| 2 | **Projects** | 卡带收藏架/游戏柜 | 3-5 张项目卡带，可翻转 |
| 3 | **Thoughts** | 像素便签墙/书桌 | 文章、想法、笔记 |
| 4 | **Contact** | 信箱/信号塔 | 联系方式、社交媒体链接 |

> **关于 "4 个 section" 的说明**：Work Order 中提及 "4 个纵向 section"，此处列出 5 段是因为 Home（首屏/工作室开场）天然独立于 4 个内容区（About / Projects / Thoughts / Contact）。从 DOM 结构看是 5 个 `<section>`；从内容逻辑看是 "1 个开场 + 4 个内容场景"。小地图导航也按 5 个节点设计，Home 节点固定在最上。

---

## 2. 逐段视觉与内容占位

### 2.0 启动画面（Splash Screen）

- **视觉**：全屏覆盖层，纯黑底，中央像素字体渐显 "LOADING..." 或像素角色 + 进度条（纯 CSS 方块填充动画）。
- **行为**：2–3 秒后自动淡出（`opacity 0 → 1 → 0`，`transition` 控制），或用户点击/按任意键立即跳过。
- **跳过按钮**：右下角像素风格 "SKIP ▶" 文字，`cursor: pointer`，点击即关闭。
- **性能注意**：进度条用 CSS `@keyframes` 驱动 `width` 或 `transform: scaleX()`，不用 JS `setInterval` 轮询。

### 2.1 Home（首屏 · 像素工作室）

- **视觉元素**：
  - 背景：像素风格房间——CSS `box-shadow` 网格地板、像素窗户（`div` + `border` 拼出窗格）、像素书架/盆栽（伪元素装饰）。
  - 中央：大号像素头像（CSS 像素画，`box-shadow` 逐像素绘制的 16×16 或 32×32 角色，或使用 `image-rendering: pixelated` 的小尺寸 emoji/SVG）。
  - 下方：像素风格标题（使用系统等宽字体栈，通过字距、阴影、块状边框制造像素感，不引入字体文件）——"你好，我是 [名字]"。
  - 副标题：小号像素字 "Builder · Thinker · Pixel Collector"。
  - 环境物件：像素电脑屏幕（CSS 绘制，屏幕区域有绿色字符闪烁动画——只是装饰，不是真终端）。
- **占位内容**：
  - 标题文字替为 `{{ .Name }}` 风格占位，方便后续替换。
  - 头像用 CSS 像素画占位（灰白格子），标注 `/* TODO: replace with real pixel avatar */`。
- **交互**：无特殊交互，仅作为视觉入口。向下滚动提示——页面底部像素箭头跳动动画（`@keyframes bounce`，`transform: translateY()`）。

### 2.2 About（像素角色面板）

- **视觉元素**：
  - 过渡背景：从工作室地板过渡到档案室墙壁——通过改变 `<section>` 的 `background-color` 和 CSS 伪元素绘制的墙面书架实现。
  - 中心内容区：一张像素信息卡（大号 `div`，`border: 4px solid` 像素边框，`border-image` 或 `box-shadow` 做双层边框像素效果）。
  - 信息卡内：像素角色再次出现（可复用 Home 的头像 CSS）+ 简短自我介绍段落（3–4 行占位文）+ 技能标签（像素风格小徽章，`display: inline-block`，像素边框）。
- **占位内容**：拉丁文或中文占位文案，`{{ .Bio }}` 标记。

### 2.3 Projects（卡带收藏架）

- **视觉元素**：
  - 背景：像素货架——CSS 绘制的木纹架子（水平线 + 渐变），每个 card 下方有阴影表示立在架子上。
  - 项目卡带（3–5 张）：
    - **正面**：卡带造型（CSS 绘制——矩形主体 + 上方凹槽 + 标签贴纸区域）。标签上有项目名（像素字体）、像素图标（CSS 小画）、简短一句话描述。
    - **背面**：卡带背面（或翻开后的详情面板）——详细描述（2–3 句话）、技术标签、链接按钮（像素风格 `<a>`）。
    - **翻转动画**：点击触发 `transform: rotateY(180deg)` 过渡，`perspective` 设在父容器。正面和背面分别用 `backface-visibility: hidden` 隐藏背面。
- **数量**：至少 3 张，至多 5 张。横向排列，`flex` 布局，在小屏幕自动换行。
- **占位内容**：卡带标签标题如 "Project Alpha"、"Pixel Tool"、"Retro Game"，描述为拉丁文占位。

### 2.4 Thoughts（像素便签墙）

- **视觉元素**：
  - 背景：像素软木板/墙壁——`background-color: #c8a96e` + CSS 绘制的大头钉/图钉（伪元素小圆点）。
  - 内容：3–5 张像素便签（微微旋转的矩形卡片，`transform: rotate(-1deg)` 等交替角度模拟随意钉上的感觉）。
  - 每张便签：标题 + 日期 + 一句话摘要 + "Read →" 链接。
- **交互**：hover 时便签轻微抬起（`transform: rotate(0deg) translateY(-4px)`），`transition` 平滑。

### 2.5 Contact（信箱 / 信号塔）

- **视觉元素**：
  - 背景：像素户外场景或简单渐变 + 像素云朵装饰。
  - 中央：像素信箱（CSS 绘制——柱体 + 弧形顶 + 小红旗）。
  - 周围：社交媒体图标（用 CSS 像素画或简单边框方块表示——Twitter/X、GitHub、Email、Blog），每个图标 hover 放大。
  - 文字："来聊聊吧 · [email protected]"。
- **占位内容**：邮箱地址替为 `{{ .Email }}`，各链接 `href="#"`。

---

## 3. 轻量交互规格

### 3.1 启动画面

- **自动关闭**：页面 `DOMContentLoaded` 后，`setTimeout` 2500ms 触发关闭（给 CSS 过渡留 500ms 余量）。关闭 = 给 splash 容器添加 `.hidden` class，触发 `opacity: 0; pointer-events: none;` 过渡。
- **手动跳过**：click 事件绑定在 splash 容器上（排除 skip 按钮双击），或 `keydown` 全局监听（任意键，但排除 F5/F12/Ctrl+R）。跳过逻辑与自动关闭相同（防抖：关闭后不再响应）。
- **过渡时长**：300–400ms，`transition: opacity 0.35s ease`。

### 3.2 小地图节点导航

- **位置**：固定右侧（`position: fixed; right: 16px; top: 50%; transform: translateY(-50%);`），竖排 5 个节点。
- **视觉**：
  - 每个节点 = 一个小像素方块（`12×12px` 或 `16×16px` 的 `<div>`，像素边框）。
  - 当前 section 对应的节点填充高亮色（如亮绿 `#5f5`），其余为暗灰（`#333` 或 `#555`）。
  - 节点之间用竖线连接（`::after` 伪元素，`width: 2px; height: 16px`，同暗灰色）。
  - 节点旁边可显示极小场景名缩写（`H / A / P / T / C`），`font-size: 8px`。
- **高亮逻辑**：
  - 使用 `IntersectionObserver` 监听 5 个 `<section>` 元素，`threshold: 0.5`（section 50% 进入视口时切换高亮）。
  - 小地图节点点击触发 `scrollIntoView({ behavior: 'smooth' })` 跳转到对应 section。
- **性能**：`IntersectionObserver` 回调中只做 class 切换（`classList.add/remove`），不做 `getBoundingClientRect` 或 `scrollTop` 手动计算。

### 3.3 卡带点击翻转

- **实现**：
  - 每张卡带 = `.cassette` 容器，内含 `.cassette-front` 和 `.cassette-back` 两个子元素。
  - `.cassette` 应用 `perspective: 800px`。
  - 点击 `.cassette` 切换 `.flipped` class。
  - `.flipped .cassette-inner`（内层 wrapper）应用 `transform: rotateY(180deg)`。
  - `transition: transform 0.5s ease`。
  - 正面/背面各自 `backface-visibility: hidden`。
- **再次点击**：翻转回来（移除 `.flipped`）。
- **约束**：同一时间只允许一张卡带翻转（可选——点击 A 时如果 B 已翻转则自动恢复 B）。此逻辑轻量：维护一个 `activeCassette` 变量，切换前移除其他 `.flipped`。

### 3.4 像素光标 / 跟随点

- **实现方案选择**（请 Codex 根据性能测试选择一种）：
  - **方案 A（推荐，最轻）**：CSS `cursor: url("data:image/png;base64,...") 8 8, auto;`——纯 CSS 自定义光标，无 JS 开销。缺点：尺寸限制（最大 32×32），不支持复杂动画。
  - **方案 B（有跟随特效）**：隐藏原生光标（`cursor: none` 在 `body` 上），用 JS 创建跟随 `<div>`（`position: fixed; pointer-events: none;`），`mousemove` 更新 `left/top`，使用 `requestAnimationFrame` 节流。跟随点可以是像素方块（8×8px）或十字准星。
- **如果选方案 B**：
  - `mousemove` 事件用 `requestAnimationFrame` 节流（标记 dirty flag，每帧只更新一次）。
  - 跟随元素用 `will-change: transform` 或直接用 `left/top`（简单场景下 `left/top` 足够）。
  - 不同 section 切换光标样式：给跟随点添加不同 class（如 `.cursor-home`、`.cursor-projects`）改变颜色或图案。
  - 在可点击元素上（卡带、便签、小地图节点）切换为 "pointer" 样式（如像素小手或方块变亮）。
- **性能红线**：mousemove 回调中绝对不能触发 `getBoundingClientRect`、`offsetTop` 等强制同步布局的 API。

### 3.5 锚点平滑滚动

- 小地图点击 → `element.scrollIntoView({ behavior: 'smooth', block: 'start' })`。
- 内部锚点链接（如 "Read →"）同样处理。
- CSS 补充：`html { scroll-behavior: smooth; }` 作为降级保障。

---

## 4. 性能约束（Codex 必须遵守）

### 4.1 技术栈

- **纯静态文件**：`index.html` + `styles.css` + `script.js`，三个文件全部内联或外链（推荐外链，便于审查）。
- **零依赖**：不引入任何 npm 包、CDN 库、Google Fonts。不新增字体文件；使用系统等宽/像素风降级字体栈，必要时用 CSS 字距、阴影和块状边框制造像素感。
- **无框架**：不使用 React/Vue/Svelte/Tailwind/Bootstrap。

### 4.2 动画规范

- **只使用 `transform` 和 `opacity`** 做动画。禁止 `left/top/width/height/margin` 动画（触发 layout）。`background-color` 过渡允许（触发 paint 但通常开销可接受，且用于 section 背景切换是合理的）。
- **`will-change`**：仅在确实需要时使用，且在动画结束后移除（或仅用于极少数元素如跟随光标）。
- **`prefers-reduced-motion`**：
  - 在 `@media (prefers-reduced-motion: reduce)` 中：
    - 所有 `transition` 和 `animation` 设为 `none` 或 `0s`。
    - 启动画面不自动播放动画，直接显示 "Click to enter" 文字。
    - 卡带翻转改为瞬间切换（无过渡）。
    - 滚动行为 `scroll-behavior: auto`。
    - 光标跟随关闭（恢复原生光标）。
  - 在 JS 中：`const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;`，如为 `true`，跳过启动画面自动计时、跳过 `requestAnimationFrame` 光标跟随。

### 4.3 资源大小

- 总 HTML + CSS + JS 目标：< 50KB（未压缩）。
- 不使用任何图片资源（`.png`/`.jpg`/`.gif`/`.svg` 文件）。所有视觉元素用 CSS 绘制（`box-shadow` 像素画、`border`、`background`、伪元素）。
- 不引入字体文件；使用系统等宽字体栈，避免额外资源。

### 4.4 DOM 规模

- 总 DOM 节点数 < 500（含小地图节点、卡带内部结构等）。
- 不做虚拟滚动、不做懒加载（5 个 section 静态内容一次性渲染完全可行）。
- 无 `<canvas>` 元素（装饰性像素屏幕动画用 CSS `<div>` + `@keyframes` 实现）。

### 4.5 事件规范

- 所有事件监听使用 `{ passive: true }` 选项（除需要 `preventDefault` 的场景——本原型中没有此类场景）。
- 全局 `mousemove` 必须用 `requestAnimationFrame` 节流。
- 不使用 `scroll` 事件做动画——使用 `IntersectionObserver` 替代。
- 启动画面关闭后，移除全局 `keydown` 监听器。

---

## 5. Codex 可执行文件要求

Codex agent 需产出以下三个文件，放在项目根目录 `prototype/` 下：

### 5.1 `prototype/index.html`

- 标准 HTML5 文档结构（`<!DOCTYPE html>`）。
- `<meta charset="UTF-8">` + `<meta name="viewport" content="width=device-width, initial-scale=1.0">`。
- `<title>` 设为占位名如 "Pixel World — {{ .Name }}"。
- `<link rel="stylesheet" href="styles.css">` 在 `<head>` 中。
- `<script src="script.js" defer></script>` 在 `</body>` 前。
- 结构：
  ```
  <div id="splash"> ... </div>
  <nav id="minimap"> ... </nav>
  <main>
    <section id="home"> ... </section>
    <section id="about"> ... </section>
    <section id="projects"> ... </section>
    <section id="thoughts"> ... </section>
    <section id="contact"> ... </section>
  </main>
  ```
- 所有占位内容用 `{{ .FieldName }}` 格式或明显的 `[PLACEHOLDER: xxx]` 注释标记。

### 5.2 `prototype/styles.css`

- CSS 变量集中定义（颜色主题放在 `:root` 中）：
  - `--pixel-black: #1a1a2e`
  - `--pixel-dark: #16213e`
  - `--pixel-mid: #0f3460`
  - `--pixel-accent: #e94560`
  - `--pixel-light: #eee`
  - `--pixel-green: #5f5`
  - 等（可自由调整，但需保持像素复古调性）。
- `@media (prefers-reduced-motion: reduce)` 全局覆盖。
- 移动端响应式：小地图在小屏（< 768px）改为底部横排或左上角收起/展开；卡带堆叠排列。

### 5.3 `prototype/script.js`

- 使用 `'use strict'`。
- 全局 IIFE 或模块模式避免全局变量污染。
- 逻辑模块：
  - Splash 管理（auto-dismiss timer + skip handler）。
  - Minimap 高亮（IntersectionObserver）。
  - Cassette flip（click handler）。
  - Cursor follower（可选方案 B，mousemove + rAF）。
  - Smooth scroll（小地图点击 → `scrollIntoView`）。
  - `prefers-reduced-motion` 检测与适配。

---

## 6. 验收清单

Hermes 验收时将逐项检查以下条目。Codex 自测通过后再提交。

### 6.1 文件与基础

- [ ] `prototype/index.html` 存在，用浏览器直接打开可正常渲染。
- [ ] `prototype/styles.css` 存在，被 HTML 正确引用。
- [ ] `prototype/script.js` 存在，被 HTML 正确引用，无 console 报错。
- [ ] 无外部依赖（检查 `<link>`/`<script>` 的 `src`/`href` 不含 `http://` 或 `https://`，除可能的本地字体文件）。
- [ ] 无 `<canvas>` 元素。
- [ ] 无 `<input>` / `<textarea>` / `<form>` 元素。
- [ ] 总 DOM 节点数 < 500（可在浏览器 DevTools 中 `document.querySelectorAll('*').length` 检查）。

### 6.2 启动画面

- [ ] 页面加载后出现像素风格全屏覆盖层。
- [ ] 约 2–3 秒后自动淡出消失。
- [ ] 点击覆盖层或按任意键可立即跳过。
- [ ] 启动画面消失后不再出现（刷新前）。
- [ ] 在 `prefers-reduced-motion: reduce` 下，启动画面不自动播放动画，显示可点击跳过的静态文字。

### 6.3 5 个场景

- [ ] Home 场景：可见像素工作室视觉元素（像素头像/标题/环境物件），无空白首屏。
- [ ] About 场景：可见像素信息卡 + 自我介绍占位文。
- [ ] Projects 场景：可见 3–5 张像素卡带，点击卡带翻转看到详情（背面内容不同）。
- [ ] Thoughts 场景：可见像素便签墙 + 至少 3 张便签。
- [ ] Contact 场景：可见像素信箱/信号塔 + 联系方式占位。
- [ ] 各场景纵向排列，滚动可达。

### 6.4 小地图导航

- [ ] 页面右侧（或小屏底部/角落）有 5 个节点的像素小地图。
- [ ] 滚动页面时，当前所在场景的对应节点高亮。
- [ ] 点击小地图节点可平滑滚动到对应场景。
- [ ] 高亮切换无明显延迟或闪烁。

### 6.5 卡带翻转

- [ ] 点击卡带正面，卡带翻转到背面（3D 旋转效果）。
- [ ] 再次点击背面（或同一卡带），翻回正面。
- [ ] 翻转动画使用 `transform: rotateY()` + `transition`，不卡顿。
- [ ] 可选：同时只有一张卡带翻转，点击新卡带时旧卡带自动翻回。

### 6.6 像素光标 / 跟随点

- [ ] 使用自定义像素光标（CSS `cursor` 或 JS 跟随点），与默认系统光标明显不同。
- [ ] 在可点击元素上光标样式有变化（如从方块变小手）。
- [ ] 跟随点（如采用方案 B）移动流畅，无明显延迟或抖动。
- [ ] 在 `prefers-reduced-motion: reduce` 下，恢复原生光标或关闭跟随动画。

### 6.7 性能与可访问性

- [ ] 所有动画仅使用 `transform` 和 `opacity`（检查 CSS 中 `@keyframes` 和 `transition` 属性）。
- [ ] `prefers-reduced-motion: reduce` 被正确响应（所有动画停止/瞬间完成，光标恢复）。
- [ ] `mousemove` 使用 `requestAnimationFrame` 节流（如采用方案 B）。
- [ ] `scroll` 事件未用于动画（仅 `IntersectionObserver`）。
- [ ] 页面滚动流畅（60fps 视觉判断），无 layout thrashing 警告（DevTools Performance 面板中无 forced reflow 标记）。
- [ ] 无 `<img>` 标签引用大图（最好完全没有 `<img>` 标签）。
- [ ] 字体降级正常：无像素字体时 monospace 也能保持基本视觉。

### 6.8 反需求确认（否定清单）

- [ ] 不是真实终端——屏幕闪烁字符无法输入、无法交互。
- [ ] 没有输入框、文本框、命令提示符。
- [ ] 没有聊天界面、NLP 对话框。
- [ ] 没有 3D 场景（Three.js/WebGL 不存在，卡带的 `rotateY` 属于允许的单元素 CSS 翻转，不算 3D 场景）。
- [ ] 没有大面积粒子动画。
- [ ] 没有流体/烟雾 Canvas 效果。
- [ ] 没有复杂拖拽/排序/物理模拟。

---

## 7. 反需求（否定清单 —— Codex 不要做）

以下任何一项出现在代码中即判定为不合格：

1. ❌ **真实终端**：没有 `<input>`、没有命令行解析、没有 process/shell/NLP 模拟。屏幕上的闪烁字符只是 CSS `@keyframes` 动画文本块，不是交互终端。
2. ❌ **输入框/聊天/命令**：不做任何形式的用户输入界面。
3. ❌ **3D 场景**：不引入 Three.js、WebGL、`<canvas>` 3D context。卡带的 `rotateY` 翻转是 2D 平面在 3D 空间中的旋转（CSS 3D transform），这是允许的——不要再往上加。
4. ❌ **流体 Canvas**：不使用 `<canvas>` 做流体模拟、烟雾、粒子系统、噪声场。
5. ❌ **大面积粒子**：不做粒子背景、粒子光标尾迹、粒子爆炸。少量 CSS 像素装饰方块（< 20 个）除外。
6. ❌ **复杂拖拽/物理**：不做拖拽排序、matter.js 物理、可拖动的窗口/卡片。
7. ❌ **图片大资源**：不引入 `.png`/`.jpg`/`.gif`/`.svg` 文件。所有视觉元素用 CSS。
8. ❌ **框架/依赖**：React、Vue、jQuery、Tailwind、Bootstrap 等一律不使用。

---

## 8. 补充备注

### 8.1 像素字体

本轮不引入字体文件，不使用 Google Fonts 或本地 woff2。统一使用系统等宽字体栈，通过文字阴影、letter-spacing、方块边框制造像素感：

```css
font-family: "Courier New", "Cascadia Mono", "Consolas", monospace;
```

### 8.2 像素画 CSS 技巧

16×16 像素角色可用 `box-shadow` 逐像素绘制。参考方法：

```css
.pixel-avatar {
  width: 4px;
  height: 4px;
  background: transparent;
  box-shadow:
    /* row 0 */ 4px 0 #ffa, 8px 0 #ffa,
    /* row 1 */ 0 4px #f80, 4px 4px #ffa, 8px 4px #ffa, 12px 4px #f80,
    /* ... 16 rows total */;
}
```

这是纯 CSS 方案，无图片依赖，保持轻量。Codex 可生成一个简单像素笑脸/角色作为占位。

### 8.3 协作流程

1. Reasonix（本 brief）→ 提交 `docs/prototype_brief_round1.md`。
2. Claude Code 审查 brief 与后续 Codex 产出，检查方向符合度。
3. Codex 基于本 brief 产出 `prototype/index.html`、`prototype/styles.css`、`prototype/script.js`。
4. Hermes 最终验收（按第 6 节清单逐项检查），写验收记录。
5. 用户在浏览器中打开 `prototype/index.html` 预览，反馈迭代。
