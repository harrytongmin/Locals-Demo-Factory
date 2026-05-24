# Task List

## Phase 1: PC Web Capture MVP

- [ ] Confirm SPMS demo environment URL and test account.
- [ ] Create `.env.spms.example` if additional SPMS login fields are needed.
- [ ] Use Kimi WebBridge to explore `central-price-ota-sync`.
- [ ] Record the exact UI path: page names, buttons, form fields, state changes, and expected results.
- [ ] Add selector hints to `scenarios/central-price-ota-sync.yaml`.
- [ ] Add Playwright dependency and install managed Chromium if needed.
- [ ] Create first Playwright script for `central-price-ota-sync`.
- [ ] Capture screenshots for every step.
- [ ] Capture a raw video recording for the full flow.
- [ ] Capture Playwright trace for debugging and UI freshness.
- [ ] Generate `timeline.json` for the scenario.
- [ ] Create the first asset manifest under `manifests/`.
- [ ] Verify large assets remain under ignored `local-assets/` or `outputs/`.

## Phase 2: GEOFlow Knowledge Linkage

- [ ] Add a GEOFlow DB query script for scenario-related knowledge and articles.
- [ ] Enrich scenario records with concrete `knowledge_refs`.
- [ ] Add step-level knowledge references where relevant.
- [ ] Create manifest schema for scenario outputs and knowledge linkage.
- [ ] Generate a knowledge-backed help-center draft for `central-price-ota-sync`.
- [ ] Define stale-content triggers: selector failure, screenshot diff, source knowledge update, or product version change.

## Phase 3: Help Center Output

- [ ] Create help-center Markdown template.
- [ ] Generate first article for `central-price-ota-sync`.
- [ ] Add screenshot placeholders and final URL fields.
- [ ] Add FAQ/troubleshooting block.
- [ ] Decide where help-center drafts are reviewed: local docs, Feishu, or GEOFlow.

## Phase 4: Tutorial And Social Video Output

- [ ] Create tutorial video script template.
- [ ] Create social video script template for 视频号、小红书、抖音 and YouTube Shorts.
- [ ] Generate scripts from the first scenario.
- [ ] Define TTS voice, subtitle, cover, and BGM rules.
- [ ] Render first tutorial video.
- [ ] Render first social short video.
- [ ] Upload approved final assets to GEOFlow server.
- [ ] Verify public video URLs.
- [ ] Update manifest with final asset URLs.

## Phase 5: App Automation

- [ ] Select first App scenario after PC MVP is stable.
- [ ] Evaluate Maestro setup and recording.
- [ ] Add App-specific fields to scenario schema if needed.
- [ ] Create first App flow file.
- [ ] Capture App screenshots and recording.

## Phase 6: Production Operations

- [ ] Add batch validation command for all scenarios.
- [ ] Add batch recording command for selected scenarios.
- [ ] Add freshness report command.
- [ ] Add Feishu table schema for scenario review and asset handoff.
- [ ] Add release notes workflow for scenario/video versions.
- [ ] Tag production-ready milestones in Git.

## Current Next Task

Start Phase 1 with `central-price-ota-sync`: confirm SPMS demo URL and login method, then use Kimi WebBridge to discover the exact UI path before writing Playwright.
