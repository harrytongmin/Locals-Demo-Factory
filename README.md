# Locals SPMS DemoFactory

Scenario-driven production workspace for `路客云SPMS` product demos, help-center materials, tutorial videos, and social short videos.

## Goal

The source unit is a product scenario, not a video file. Each scenario defines the user role, business goal, SPMS feature path, automation steps, GEOFlow knowledge links, and required outputs. From one scenario, the project should generate:

- help-center article with steps and screenshots
- product tutorial video script and recording
- social short-video script for WeChat Channels, Xiaohongshu, Douyin, or YouTube Shorts
- asset manifest with public GEOFlow server URLs

## Project Boundary

This is an independent project, separate from `GEOFlow-XHS`.

- `GEOFlow-XHS`: Xiaohongshu note and infographic production.
- `Locals-SPMS-DemoFactory`: PC/App operation capture, help-center docs, product tutorials, and video assets.

The project is stored locally at `/Users/harrysu/Locals-SPMS-DemoFactory` because raw screen recordings and trace files are too large for iCloud.

## Storage Rule

- Commit code, scenario YAML, docs, schemas, and manifests.
- Do not commit raw recordings, trace files, rendered videos, or private credentials.
- Store large local working assets under `local-assets/`.
- Upload approved final assets to GEOFlow server under `/srv/geoflow/uploads/videos/spms-demo/`.

## Initial MVP

Start with PC web scenarios before App automation:

1. `central-inventory-anti-oversell`: 中央房态，多渠道防超卖
2. `central-price-ota-sync`: 中央房价，改价并同步 OTA
3. `smart-housekeeping-workorder`: 智能保洁，派单维修回到房态

Each scenario should produce screenshots, a raw screen recording, a timeline JSON, help-center Markdown, tutorial video script, and social video script.

## Recommended Stack

- PC web automation: Playwright as the repeatable production baseline.
- Browser exploration: Kimi WebBridge for real-login exploration and first-pass path discovery.
- App automation: Maestro first, Appium only when more control is needed.
- Web replay research: rrweb/OpenReplay for future in-product replay and behavior evidence.
- Video rendering: reuse HyperFrame/OpenClaw patterns when moving from scripts to final videos.

## Commands

```bash
npm run scenarios:list
npm run scenarios:validate
```

## Local Credentials

Feishu credentials have been copied locally into `.env.feishu-xhs` from `GEOFlow-XHS`. This file is ignored by Git. See `docs/INTEGRATIONS.md` before creating Feishu tables or uploading server assets.

## Planning Docs

- `docs/PROJECT_MEMORY.md`: durable project decisions and current baseline.
- `docs/ROADMAP.md`: phased implementation plan.
- `docs/TASKS.md`: executable checklist for the next work sessions.
