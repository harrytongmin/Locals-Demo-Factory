# Integrations

## GEOFlow

Use GEOFlow as the product knowledge and final asset storage system.

Production source:

```text
host: 106.53.150.194
user: hyperops
app path: /srv/geoflow
db: geo_flow
postgres container: geoflow-postgres-prod
```

Final approved demo assets should be uploaded under:

```text
/srv/geoflow/uploads/videos/spms-demo/<scenario_id>/<version>/
```

Public URL pattern:

```text
http://106.53.150.194/uploads/videos/spms-demo/<scenario_id>/<version>/<file>
```

## Feishu

This project has copied the local Feishu configuration from `GEOFlow-XHS` into:

```text
.env.feishu-xhs
```

That file contains real local authorization values and must not be committed.

The checked-in examples are:

```text
.env.example
.env.feishu.example
.env.openai.example
```

The first DemoFactory Feishu table is not created yet. Reuse the same Feishu app credentials, but create a separate table for demo scenarios, recordings, help-center drafts, and video assets. Do not mix this project into the existing Xiaohongshu production table.

## Related Local Projects

```text
/Users/harrysu/Library/Mobile Documents/com~apple~CloudDocs/GEOFlow-XHS
/Users/harrysu/Library/Mobile Documents/com~apple~CloudDocs/Hyperframe
/Users/harrysu/GEOFlow
```

- `GEOFlow-XHS`: title/copy standards and image production lessons.
- `Hyperframe`: video rendering, TTS, subtitle, and asset handoff practices.
- `GEOFlow`: knowledge base, generated articles, images, and production server.
