# Project Roadmap

## Objective

Build a scenario-driven production system for 路客云SPMS product demonstrations. The system should turn one verified product scenario into help-center content, tutorial videos, and social short videos while keeping every asset linked to GEOFlow knowledge and product UI evidence.

## Phase 0: Foundation

Status: complete.

Deliverables:

- Standalone local repo outside iCloud.
- Scenario schema and three MVP scenario drafts.
- Local Feishu credential copy, ignored by Git.
- Storage policy for local raw assets and GEOFlow server final assets.
- Initial Git baseline and tag.

## Phase 1: PC Web Capture MVP

Goal: prove that one PC web scenario can be explored, scripted, recorded, and converted into structured evidence.

Deliverables:

- Confirm demo account, base URL, permissions, and safe test data.
- Use Kimi WebBridge to discover one complete scenario path.
- Convert the path into a repeatable Playwright script.
- Capture raw recording, screenshots, trace, and `timeline.json`.
- Store local assets under `local-assets/`.
- Produce first asset manifest with local paths and planned server URLs.

Recommended first scenario: `central-price-ota-sync`.

## Phase 2: GEOFlow Knowledge Linkage

Goal: connect each scenario and step to product knowledge so help content and scripts are grounded in verified facts.

Deliverables:

- Query GEOFlow production DB for related knowledge chunks, articles, titles, keywords, and image references.
- Add `knowledge_refs` at scenario and step level.
- Create a manifest schema for `scenario_id`, `step_id`, `knowledge_refs`, `asset_urls`, and `product_version`.
- Generate a draft help-center article from scenario steps plus GEOFlow knowledge.
- Define freshness checks: UI screenshot changed, selector failed, or knowledge source updated.

## Phase 3: Help Center Output

Goal: generate user-facing help content from the same scenario evidence.

Deliverables:

- Help-center Markdown template.
- Step screenshot references.
- Troubleshooting and FAQ section generated from GEOFlow knowledge.
- Version/freshness metadata in each help article.
- Optional Feishu review table for help-center drafts.

## Phase 4: Tutorial And Social Video Output

Goal: turn recorded evidence into video scripts and rendered video assets.

Deliverables:

- Tutorial video script template: 60-120 seconds, slower, instructional.
- Social short-video script template: 30-60 seconds, hook-led, platform-specific.
- Voiceover, subtitle, cover copy, and BGM plan.
- Reuse HyperFrame/OpenClaw patterns where practical.
- Upload final videos to GEOFlow server and write public URLs into manifests.

## Phase 5: App Automation

Goal: extend the same scenario model to App operations.

Deliverables:

- Evaluate Maestro against one App scenario.
- Record App flow execution.
- Align App scenario fields with PC web scenario schema.
- Add App screenshots and recordings to the same manifest model.

## Phase 6: Production Operations

Goal: make the system maintainable as SPMS changes.

Deliverables:

- Batch run command for scenario validation and recording.
- UI change detection report.
- Asset freshness dashboard or Feishu table.
- Regeneration workflow for affected help articles and videos.
- Release/version policy for product demo assets.
