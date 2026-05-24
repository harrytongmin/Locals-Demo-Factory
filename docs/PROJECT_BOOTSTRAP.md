# Project Bootstrap

## Decision

`Locals-SPMS-DemoFactory` is a standalone local project at:

```text
/Users/harrysu/Locals-SPMS-DemoFactory
```

It is intentionally not stored in iCloud because raw recordings, traces, screenshots, audio, and rendered videos will grow quickly.

## Why Independent

This project has a different boundary from `GEOFlow-XHS`.

- `GEOFlow-XHS` produces Xiaohongshu note text and infographic images.
- `Locals-SPMS-DemoFactory` captures SPMS product operation flows and turns them into help-center content, tutorials, and social videos.

It can reuse GEOFlow knowledge, GEOFlow server storage, and HyperFrame/OpenClaw video production practices, but it should keep its own repo, versioning, scenarios, and asset manifests.

## First Milestone

Build a PC web MVP around three product scenarios:

1. 中央房态：多渠道防超卖
2. 中央房价：改价并同步 OTA
3. 智能保洁：派单、维修、回到房态

The milestone is complete when each scenario has a scenario file, recorded assets, timeline JSON, help-center draft, tutorial script, social script, and server asset URLs.
