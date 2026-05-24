# Architecture

## Principle

The scenario is the source of truth. Screen recordings, screenshots, help-center articles, tutorial videos, and social videos are derived assets.

## Layers

1. Scenario layer: role, goal, feature, steps, knowledge links, and expected outputs.
2. Automation layer: PC web via Playwright, app via Maestro or Appium, real-login exploration via Kimi WebBridge.
3. Capture layer: screenshots, raw recordings, traces, DOM or accessibility metadata, and timeline JSON.
4. Knowledge layer: links each scenario and step to GEOFlow knowledge chunks, articles, images, and SPMS capability keywords.
5. Content layer: help-center Markdown, tutorial script, social script, subtitles, voiceover plan, cover copy, and rendered assets.
6. Publishing layer: GEOFlow server asset URLs, Feishu review records, and future help-center publication.

## Data Contract

Every output should be traceable to:

- `scenario_id`
- `feature_id`
- `step_id`
- `knowledge_refs`
- `asset_manifest`
- `product_version`

This lets the system identify which help articles or videos need regeneration when the product UI changes.
