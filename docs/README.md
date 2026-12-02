# Documentation

This directory contains the project material that is too detailed for the root README.

## Authority model

1. **Requirements** - [`AGENTS.md`](../AGENTS.md) is the canonical product brief, technical constraints, palette, and coding standards.
2. **Implemented behavior** - the code in `../frontend/src` and its tests define what the app actually does.
3. **Guides** - [`guides/development.md`](guides/development.md) explains how to run, test, and change the app.
4. **History** - [`history/`](history/MVP_PLAN.md) records completed work and is non-normative.

If a requirement and the code disagree, the requirement wins and the code should be fixed.

## Index

| Document | When to read it |
| --- | --- |
| [Project overview](../README.md) | First-time orientation |
| [Development guide](guides/development.md) | Setting up, running, testing, or changing the app |
| [MVP build plan](history/MVP_PLAN.md) | Looking up how the MVP was scoped and delivered |

## Where new documentation belongs

- `requirements/` - product requirements when they outgrow `AGENTS.md` (currently owned by `AGENTS.md`)
- `architecture/` - diagrams and boundary decisions
- `specs/` - normative behavior for features beyond the MVP
- `plans/` - active implementation plans
- `guides/` - task-oriented how-tos
- `reference/` - command, configuration, and data reference tables
- `history/` - completed or superseded documents, marked non-normative

Do not create a category until there is content for it.

## Paths intentionally left in place

- [`AGENTS.md`](../AGENTS.md) - agent-facing requirements and standards; moving it would change how agents work in this repo.
- [`frontend/AGENTS.md`](../frontend/AGENTS.md) - generated and re-added by `next dev`; it is not project documentation.
- [`community_contributions/`](../community_contributions) - upstream community material from the original skeleton, unrelated to this app.
