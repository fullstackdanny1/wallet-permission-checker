# Workflow

How a change gets from an idea to the main branch. Read this before opening a
pull request or making a release.

## For each task

1. Write or update the spec in docs/specs/, starting from docs/specs/TEMPLATE.md.
2. Ask the agent for a plan first, then for the code.
3. Read the diff, run the project, run bin/check.
4. Write what happened in docs/ai-log.md.
5. Commit, push, open a pull request.

## Releases

Every push to main is a release. A GitHub Actions workflow runs `yarn build`
and publishes dist/ to GitHub Pages (docs/decisions.md, 2026-12-16). The
workflow does not exist yet; see docs/state.md.

Course deadlines (Status 1 to 4) are in docs/product-spec.md, section 13.
