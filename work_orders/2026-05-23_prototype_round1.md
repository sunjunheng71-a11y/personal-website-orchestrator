# Work Order — 个人网站原型 Round 1

## Orchestrator
Hermes 只做主控、验收、记录；不要单人直接完成全部设计与开发。

## 已读取规则 / 上下文
- `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/context_packet.md`
- `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/orchestrator_synthesis_v2.md`
- `/mnt/c/Users/29121/Documents/Obsidian Vault/Hermes记录Vault/04_项目与任务记录/个人网站_设计灵感与偏好.md`

## 定版方向
像素小世界个人主页：开场进入像素工作室，滚动探索不同房间/场景，右侧小地图节点导航，点击项目卡带查看详情。

## 强制约束
1. 展示用个人网站，不是 AI 工具。
2. 不做真实终端、输入框、命令交互、聊天/NLP。
3. “终端/AI 屏幕”只能是像素装饰或环境物件。
4. 纯 HTML/CSS/JS，第一轮不引入框架、不引入依赖、不做部署。
5. 轻量：不要 3D、不要大面积粒子、不要流体 Canvas、不要复杂拖拽/物理。
6. 不能只是像素背景 + 文字；必须有小世界感、滚动场景感、特殊光标、项目卡带翻转这些记忆点。
7. 内容先用占位，但结构要能替换为真实个人简介/项目/想法/联系方式。

## Worker 分工
- DeepSeek/Reasonix：产出 `docs/prototype_brief_round1.md`，给 Codex 清晰可执行的布局、交互、性能验收清单。
- Claude Code：作为高质量 UX/架构审查 worker，审查 Reasonix brief 与 Codex 原型是否符合“像素小世界、轻量、不是真终端”的方向；Claude 不自验收、不直接标记完成。
- Codex：基于 brief 产出 `prototype/index.html`、`prototype/styles.css`、`prototype/script.js`，并不要修改 agent 私有目录。
- Hermes：最终验收文件结构、静态页面可打开性、规则符合度，并写记录。

## MVP 验收
- 有可跳过/会自动消失的像素启动画面。
- 4 个纵向 section：Home/About/Projects/Thoughts/Contact，像素小世界场景。
- 右侧/角落小地图节点导航，当前 section 高亮。
- 项目卡带 3-5 张，点击翻转看详情。
- 自定义像素光标或明显的 cursor follower，不要卡顿。
- 代码清晰，无外部依赖，浏览器直接打开 `prototype/index.html` 可预览。
