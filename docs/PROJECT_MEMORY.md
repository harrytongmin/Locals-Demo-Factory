# Project Memory

## Current Working Directory

All DemoFactory work should happen in:

```text
/Users/harrysu/Locals-SPMS-DemoFactory
```

Do not continue DemoFactory implementation in `GEOFlow-XHS` unless explicitly requested.

## Durable Decisions

- This project is independent from `GEOFlow-XHS`.
- It lives on local disk, not iCloud, because raw recordings, traces, screenshots, audio, and rendered videos can grow quickly.
- Scenario YAML is the source of truth. Videos, screenshots, help articles, tutorial scripts, and social scripts are derived outputs.
- Real Feishu credentials are available locally in `.env.feishu-xhs` and must remain ignored by Git.
- Final approved video/image assets should be uploaded to GEOFlow server, then referenced by URL in manifests or future Feishu tables.
- The first automation target is PC web. App automation comes after the PC workflow is stable.
- Kimi WebBridge is for real-login exploration and first-pass path discovery. Playwright is the repeatable production baseline for PC web.
- Maestro is the preferred first App automation candidate; Appium is reserved for deeper control if Maestro is insufficient.

## Reusable Source Systems

- GEOFlow production knowledge and article source:
  - host: `106.53.150.194`
  - user: `hyperops`
  - app path: `/srv/geoflow`
  - database: `geo_flow`
  - postgres container: `geoflow-postgres-prod`
- `GEOFlow-XHS` can be referenced for social copy standards and Feishu integration patterns.
- `Hyperframe` can be referenced for short-video rendering, subtitle, TTS, and BGM workflow patterns.

## Current Baseline

- Version: `0.1.0`
- Git tag: `v0.1.0`
- Initial scenarios:
  - `central-inventory-anti-oversell`
  - `central-price-ota-sync`
  - `smart-housekeeping-workorder`
- Scenario validation passes with `npm run scenarios:validate`.

## Next Operating Rule

When the user says to continue this project, first inspect this file, `docs/ROADMAP.md`, and `docs/TASKS.md`, then work in the current project directory.
