# Asset Storage

## Local Working Assets

Large generated files are stored under ignored local folders:

```text
local-assets/raw-recordings/
local-assets/screenshots/
local-assets/traces/
local-assets/audio/
local-assets/renders/
outputs/
```

These folders are not committed to Git.

## Final Asset Storage

Approved final assets should be uploaded to GEOFlow server:

```text
/srv/geoflow/uploads/videos/spms-demo/<scenario_id>/<version>/
```

Public URL pattern:

```text
http://106.53.150.194/uploads/videos/spms-demo/<scenario_id>/<version>/<file>
```

## Manifest Rule

Only commit manifests that reference approved server URLs. Do not commit the video files themselves.

Each manifest should include:

- scenario ID
- product version
- recording date
- source knowledge refs
- help-center output URL
- tutorial video URL
- social video URLs
- raw local path placeholders, if needed
