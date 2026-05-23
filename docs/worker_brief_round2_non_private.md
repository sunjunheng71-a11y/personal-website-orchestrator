# Round 2 Worker Brief — Personal Website Prototype (Non-private)

Date: 2026-05-23
Owner / final reviewer: Hermes
Project: personal website prototype

## Exact project path

`/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator`

Workers may read and edit only the prototype implementation files below unless explicitly told otherwise by Hermes:

- `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/prototype/index.html`
- `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/prototype/styles.css`
- `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/prototype/script.js`
- New static prototype assets may be copied under:
  - `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/prototype/assets/`
- Optional new static pages may be added under:
  - `/mnt/c/Users/29121/Documents/Projects/personal-website-orchestrator/prototype/pages/`

Do not edit private agent config, memory, credentials, or unrelated user files.

## Exact material paths allowed for this task

Only these external material files are allowed as visual inputs:

1. Cursor material:
   - `/mnt/c/Users/29121/Documents/website-materials/光标素材.png`
   - PNG, 1254x1254, RGB, no alpha channel, mostly white background.
   - Vision analysis failed repeatedly for this file; metadata/non-white mask suggests a diagonal cursor/sword-like asset on a white background. Treat as a candidate sword/special cursor. It likely needs cropping and/or white-background removal before use.

2. Character/avatar material:
   - `/mnt/c/Users/29121/Documents/website-materials/网站小人素材.png`
   - PNG, 1086x1448, RGB, no alpha channel, black background.
   - Visual observation from compressed retry: pixel-art full-body character, messy dark hair, large black rectangular glasses, light skin, neutral/mildly serious expression, long beige trench coat over black shirt, black pants, dark shoes, possible small earring/accessory. Use as the website character/avatar instead of the current CSS/red/pixel placeholder.

If copying assets into the prototype, copy them into `prototype/assets/` and reference relative paths from HTML/CSS. Prefer not to reference absolute Windows/WSL paths in shipped HTML/CSS.

## User decisions / design direction

- Website purpose: display-oriented personal website, not an AI tool, not a fake terminal app.
- Visual direction: pixel-game small-world feeling is primary; AI terminal/control-console feeling is secondary. Target balance: roughly 7:3 small-world vs AI-terminal.
- Desired impression: entering a personal pixel world / studio, with memorable but lightweight interactions.
- Avoid: empty/minimal generic resume page, ordinary AI-tech template, merely changing font/background to pixel style, overloading the page with heavy effects.
- Performance: keep lightweight. Avoid heavy 3D, large particle systems, canvas-fluid effects, framework migration, npm/CDN dependencies unless Hermes later approves.
- Content truthfulness: do not invent projects. Remove/avoid `Word Tools` / `AI 文档生成工具` or similar unsupported project claims.
- Structure preference: loading screen should have an explicit Enter/进入 button; main buttons should be able to lead to independent pages/routes, even if pages are lightweight placeholders in this prototype.
- Interaction preference: stackCover-like split/stack scrolling is preferred over ordinary vertical sections.

## Content boundaries

Allowed:

- Public/prototype-level design preferences listed in this brief.
- Current prototype files and the two visual assets listed above.
- Generic placeholder copy where real personal content is not provided, clearly marked as placeholder.

Not allowed:

- Hermes private memory, user private notes, credentials, API keys, local auth files, `.env`, worker memories, or unrelated Obsidian records.
- Claims that the user built products not confirmed in the brief.
- External publishing/deployment, git push, dependency install, or edits outside the allowed prototype scope.

## Implementation targets

Implement within the static prototype only:

1. Asset integration
   - Copy allowed image assets into `prototype/assets/`.
   - Replace current CSS-generated pixel avatar / red placeholder figure with the provided character image.
   - Use the cursor/sword material as a special cursor if feasible after cropping/background handling; otherwise leave a clear TODO/comment and keep existing lightweight cursor fallback.

2. Loading/enter behavior
   - Replace auto-only splash behavior with explicit Enter/进入 button behavior.
   - It may still allow skip/keyboard activation, but the user should clearly see and click an enter button.

3. StackCover-like section behavior
   - Convert ordinary long vertical sections into a stack/split-cover feeling: sticky stage, layered cards/panels, section state changing with scroll, or equivalent lightweight static implementation.
   - Preserve reduced-motion fallback.

4. Independent pages/routes
   - Main buttons/links should open independent lightweight pages under `prototype/pages/` or use a simple hash/router if the implementation worker chooses that route.
   - Keep pages static and small. They can be placeholders but should be real navigable destinations.

5. Content cleanup
   - Clean project cards and remove unsupported claims, especially `Word Tools` / `AI 文档生成工具`.
   - Keep content honest and prototype-safe.

## Worker route / responsibilities

Use orchestrated route, not direct one-shot code route:

1. Design worker
   - Output visual方案, component structure, stackCover interaction advice.
   - No file mutation required unless explicitly assigned.

2. Implementation worker
   - Edit only prototype files and copied assets under allowed paths.
   - Do not self-accept. Completion means “ready for review/test”, not final done.

3. Review worker
   - Check implementation against this brief and user decisions.
   - Report blocking/non-blocking issues; do not modify files unless assigned a separate fix task.

4. Test worker
   - Run static checks, JS syntax checks, local-server/browser/responsive/accessibility basics if available.
   - Report evidence and limitations.

5. Hermes
   - Final owner of acceptance.
   - Must inspect diff and run/confirm checks after worker outputs.
   - Only Hermes may call final result accepted.

## Validation expectations

At minimum after implementation:

- Inspect git diff / changed files.
- Run `node --check prototype/script.js` if JS exists.
- Check HTML references to local assets/pages are valid.
- Check there are no external HTTP/CDN references unless intentionally approved.
- Optional local server from `/prototype`: `python3 -m http.server 8000`.
- Browser/static responsive/accessibility check if available.

## Output format expected from workers

Each worker must return:

- What was done / analyzed.
- Files changed, if any.
- Evidence/checks run.
- Risks or limitations.
- Whether the result is ready for Hermes review.

Workers must not include private memory, credentials, or unrelated notes in outputs.
