# Repository Guidelines

## Project Structure & Module Organization

- `scenarios/`: YAML scenario definitions for SPMS feature demos.
- `scenario-schema/`: JSON schema and field contract for scenarios.
- `docs/`: architecture, workflow, storage, and tool research notes.
- `scripts/`: local CLI utilities for listing, validating, and preparing assets.
- `src/`: future reusable automation and manifest modules.
- `manifests/`: committed asset indexes that point to server URLs.
- `local-assets/` and `outputs/`: ignored local working folders for raw video, screenshots, traces, audio, and renders.

## Build, Test, and Development Commands

- `npm run scenarios:list`: list scenario IDs, titles, and target outputs.
- `npm run scenarios:validate`: validate scenario structure and required fields.
- `npm run assets:manifest`: placeholder for building public asset manifests from approved outputs.

## Coding Style & Naming Conventions

Use Node.js ESM scripts. Keep scenario IDs lowercase kebab-case, for example `central-price-ota-sync`. Use explicit filenames that match scenario IDs. Keep generated media out of Git.

## Testing Guidelines

Scenario validation is the first quality gate. Automation scripts added later should include dry-run mode where possible. For browser flows, prefer repeatable Playwright scripts after the path has been discovered with Kimi WebBridge.

## Commit & Pull Request Guidelines

Use concise imperative commits, for example `chore: initialize demo factory` or `feat: add central price scenario`. PRs should describe scenario changes, linked GEOFlow knowledge sources, affected assets, and whether help-center or video outputs need regeneration.

## Agent-Specific Instructions

Do not store credentials or large media in Git. Treat scenario YAML as the source of truth. Final videos should be uploaded to GEOFlow server and referenced by URL in manifests.
