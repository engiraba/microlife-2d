MicroLife — Mini‑Games API

Purpose
Provide a minimal, stable interface to implement modular, lazily‑loaded mini‑games that the engine can start/stop and that return standardized results.

Lifecycle
- export default { init(ctx), start(params) }
- init(ctx) — optional; called once before start. ctx contains: { scene, game, gm } and may contain { anomaly }.
- start(params) — required; returns a Promise that resolves with a Result object when the game ends.

API details
- init(ctx)
  - ctx.scene: reference to current Phaser Scene
  - ctx.game: Phaser.Game instance
  - ctx.gm: GameManager instance
  - ctx.anomaly (optional): current anomaly info if any
  - Should return Promise<void> or void

- start(params) -> Promise<Result>
  - params may include: { difficulty, anomaly }
  - Should create UI elements in the provided scene and resolve when finished

- Result object format
  - { deltaStats: { [statName]: number }, events: string[], score: number }
  - deltaStats keys will be merged into global stats via GameManager.modifyStats
  - events are appended to the journal
  - score is an optional numeric value

Implementation guidelines
- Minigames must clean up all created objects (graphics, timers, input handlers) before resolving
- Use scene.add / scene.time / scene.events to schedule updates
- Respect `params.anomaly` or `ctx.anomaly` to modify internal rules when an anomaly is active
- Keep duration short (10–30s) by default; implement a timeout fallback
- Avoid direct DOM manipulation; use Phaser display objects where possible (DOM allowed for rapid prototyping)

Testing
- Provide at least one unit test verifying `start()` returns a Promise and that the returned object matches the Result format
- Provide a mock scene if needed to run logic in Node unit tests

Examples
- See `src/minigames/work.js` for a timing example

Notes
- The engine loads minigames dynamically: `import('./minigames/foo.js')`
- Keep minigames small and tightly scoped for fast lazy loading
