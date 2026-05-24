# Tooling Research

## Local Production Stack

### Kimi WebBridge

Use for first-pass exploration, real Chrome login sessions, complex permission flows, and manual/AI assisted path discovery. It is useful when the product requires a real browser state, but it should not be the only long-term batch production baseline.

### Playwright

Use for repeatable PC web automation, screenshots, video recording, trace files, and regression checks. Playwright can use its managed Chromium browser, so it does not have to depend on the user's installed Chrome version.

### Maestro

Use first for App automation because its YAML flow style maps well to product scenarios. It can record flow execution and is usually simpler than Appium for scenario demos.

### Appium

Use when mobile automation needs deeper control than Maestro provides.

### rrweb / OpenReplay

Consider later for web replay, DOM-level recordings, and behavior evidence. These are useful for help-center freshness and real-user path analysis, but they do not replace curated marketing/tutorial recordings.

## Commercial References

- Guidde: AI-assisted how-to video documentation, voiceover, and knowledge-base article generation.
- Supademo: interactive demos for product education, sales enablement, and customer onboarding.
- Tango and Scribe: automatic step-by-step documentation from screen actions.
- Navattic and Storylane: interactive product demos for website and sales-led use cases.

## Buying Strategy

Do not buy a platform before the internal scenario and asset model is stable. Use these tools as reference products first, then decide whether a paid tool should be used for a specific output channel.
