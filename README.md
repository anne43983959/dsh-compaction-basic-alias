# dsh-compaction-basic-alias

> **当前版本 0.2.1-rc.5-local.1｜历史兼容 shim，030 不使用**：仅用于 0.2.x 线，把 `dsh-compaction-engine` 以 `@deepseek-ai/dsh-compaction-basic` 同名槽位加载到 022/rc5 及更早的 0.2.x profile；030（0.3.0-rc.2）由 `dsh-compaction-engine-030` 覆盖 preset，不安装本包。已知边界：只做别名转发、不包含引擎逻辑；必须与 0.2.x 引擎配套；不在 0.3.x 兼容范围。

> Local same-name shim for **@deepseek-ai/dsh-compaction-basic**.
> Package version **0.2.1-rc.5-local.1**. Private; distributed from the cloned repository.
> Repository: https://github.com/anne43983959/dsh-compaction-basic-alias · License: MIT

## Why this package exists

DSH presets load the compaction plugin by the bare package name `@deepseek-ai/dsh-compaction-basic` resolved from the active profile's dependencies. Installing this package under that name shadows the built-in module, so the host constructs the local engine in the exact slot it already knows. No bundle patch, no preset edit, and no group insert are required.

## Upstream

- **Slot name.** `@deepseek-ai/dsh-compaction-basic` is the upstream package name shipped with DeepSeek Harness; this repository only occupies the name so the host resolves the local engine.
- **Engine.** The sibling repository [`dsh-compaction-engine`](https://github.com/anne43983959/dsh-compaction-engine), imported by relative path. It must be cloned next to this repository.

## What it contains

- `package.json` declares `name` = `@deepseek-ai/dsh-compaction-basic`, `type` = `module`, and the host-provided peers.
- `index.js` imports `../dsh-compaction-engine/index.js` and exports a thin subclass.
- It declares no `dsh.bundle`, registers no tool, and does not modify the profile.
- The constructor emits `dsh-compaction-engine alias loaded for PTC` at info level; visibility in the instance log depends on the host logger sink.

## Layout requirement

The alias imports the engine by relative path, so the two directories must remain siblings under the launcher's `plugins` directory:

```text
<launcher>/plugins/dsh-compaction-engine
<launcher>/plugins/dsh-compaction-basic-alias
```

Moving either directory, or installing the alias alone, breaks the import.

## Install

The alias imports the engine by relative path, so clone both repositories as siblings under `<launcher>/plugins/`:

```powershell
git clone https://github.com/anne43983959/dsh-compaction-engine.git     "<launcher>/plugins/dsh-compaction-engine"
git clone https://github.com/anne43983959/dsh-compaction-basic-alias.git "<launcher>/plugins/dsh-compaction-basic-alias"
```

Then link-install this alias into the target profile:

```powershell
$launcher = '<launcher>'
$version  = '<running dsh version>'
$home     = '<actual home directory>'
$bin      = "$launcher/versions/$version/node_modules/@deepseek-ai/dsh/lib/bin.js"
$store    = "$launcher/.pnpm-store"

$env:DSH_HOME = $home
node $bin plugin --profile web add "link:$launcher/plugins/dsh-compaction-basic-alias" --config.store-dir=$store
```

Restart the instance and create a new PTC session. The alias only changes the PTC summarize path; standard sessions continue to use the engine's `super.summarize` base behavior. Update with `git pull` in both clones and restart.

## Rollback

```powershell
node $bin plugin --profile web remove '@deepseek-ai/dsh-compaction-basic' --config.store-dir=$store
```

Restart afterwards. The engine directory may remain in place; it is inert without the alias.

## Peers

Range: `>=0.2.1-rc.5 <0.2.3-0` with prerelease support.

- `@deepseek-ai/dsh` — optional.
- `@deepseek-ai/dsh-tools` — optional.

The alias cannot declare `@deepseek-ai/dsh-compaction-basic` as a peer because that is its own package name. The engine package declares the full peer set, including the base engine and the LLM package.

## Notes

- This package is not published to npm and is not listed in `dsh.profile.bundles`.
- The same-name shadowing is intentional; do not rename the package.
- Do not add a profile-level `cordis.patch.yml` that disables `compaction-basic`; the alias already occupies the slot.

## Development record

The engine behaviour, installation, tests, and limitations are documented in the sibling package `dsh-compaction-engine` (see its README). The project record lives in the launcher workspace under `docs/plans/dsh-compaction-engine/`.

## License

MIT. See [LICENSE](LICENSE).
