## Agent skills

### Issue tracker

Issues live in GitHub Issues for `jaegermoritz/adaptance`. See `docs/agents/issue-tracker.md`.

### Triage labels

Canonical triage roles map 1:1 to GitHub labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` at the repo root and ADRs under `docs/adr/`. See `docs/agents/domain.md`.

## Public search discovery

When changing public routes or copy, preserve the canonical origin, update the public sitemap and crawler policy as appropriate, and run the GEO built-output regression tests. Publish only verified, visible claims in structured data. Keep all non-public routes, previews and personal data out of indexing; use access control for confidential content. See [search discovery](docs/search-discovery.md).
