# Conventional Commits — Week 1 (P1)

Format: `<type>: <summary>` — imperative mood ("add", not "added"), ~50 chars, no trailing period.

Five examples, one per required category:

| # | Commit subject | Type | Semver effect |
|---|----------------|------|---------------|
| 1 | `feat: add min-posts filter to user report` | new feature | **minor** bump |
| 2 | `fix: correct tie-break order in report sort` | bug fix | **patch** bump |
| 3 | `docs: add setup steps to README` | docs change | none |
| 4 | `style: format sources with prettier` | formatting only | none |
| 5 | `chore: add eslint and prettier dev dependencies` | build/config | none |

Semver note (deeper): `feat` → minor (new capability, backwards compatible),
`fix` → patch (repair, no new capability), `docs`/`style`/`chore` → no release
by themselves. A breaking change (`feat!:` or `BREAKING CHANGE:` footer) → major.
