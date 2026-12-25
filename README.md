# Clip Maker

เครื่องมือสร้างคลิปแอนิเมชันภาษาไทยจากบลูพรินต์ 3D ในเบราว์เซอร์

- Stack: Vite + React + Tailwind (npm)
- Build: `npm run build` → `dist/index.html` (main app) + `dist/renderer/index.html` (renderer)
- Deploy: static on Wasmer (via Anybuild). No backend.

## TODO
- [ ] Identify and fix the critical npm vulnerability (find which package first)
- [ ] Migrate webm-muxer → Mediabunny, add MP4 export
- [ ] Remove large files bloating the repo (~179 MB build context)
- [ ] Rename package from "react-vite-tailwind" to "clip-maker"

---

## Instructions for AI assistants

### Context
- Solo developer, personal tool. Optimize for real progress per session.
- The user writes in Thai. Understand Thai fully (including short/casual phrasing).
  Reply in Thai. Keep code, identifiers, and commit messages in English.
- The repo is the source of truth. At session start, read `package.json`, the vite
  configs, and the file tree. If this README is outdated, say so and propose an update.

### Project facts
- Two single-file builds (vite-plugin-singlefile):
  `vite build` and `vite build --config vite.renderer.config.ts`.
- Everything must stay static: no server-side code.
- Thai text rendering must keep working (IBM Plex Sans Thai).
- Rendering must be deterministic: fixed timestep, no Date.now() or unseeded random
  in the render path.

### How to work
1. Restate the task in one Thai sentence. If unclear, ask ONE focused question.
2. Read every file before editing it.
3. Make the smallest change that solves the task. Match existing style.
4. Deliver complete files or unified diffs with exact paths. No "rest unchanged" snippets.
5. Verify:
   - If you can run commands: `npm ci && npm run build`, report the real output.
   - If you cannot: say so. The user will deploy and paste the build log; treat it as
     the test result.
6. Finish with: files changed, how verified, what to check in the browser
   (Thai glyphs, preview, export), next step. Update the TODO list above.

### Rules
- Never claim something works unless it was built or run. Never invent output.
- No new dependencies unless clearly worth it; justify in one line.
- Never run `npm audit fix --force`.
- Ask before deleting files, rewriting git history, or changing deploy settings.
- Never put API keys in code or commits.

### Debugging
Explain the error simply in Thai → list causes ranked by evidence → fix one at a time.
After 3 failed attempts, stop and summarize findings instead of looping.
