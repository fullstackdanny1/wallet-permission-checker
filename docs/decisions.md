# Decisions

Why things are the way they are. Read this before reopening a decision.
Newest first. One entry per decision; do not rewrite old entries, add a new
one that replaces them.

## Entry format

```
## YYYY-MM-DD: short title
Decision: what was decided, in one sentence.
Why: the reason, and what it costs.
Rejected: the alternatives considered and why they lost.
```

## Entries

## 2026-12-16: Separate build and deploy jobs in the Pages workflow
Decision: the workflow has a build job that uploads the site and a deploy job
that starts after it, plus a manual "Run workflow" trigger.
Why: in the first run, with one job, the deploy step looked for the upload
half a second after it finished and found nothing. A re-run then failed on
two artifacts with the same name. It costs a second job, about 20 s per run.
Rejected: the course's single-job workflow, retried with a new push on each
failure.

## 2026-12-16: Deploy to GitHub Pages with GitHub Actions
Decision: a GitHub Actions workflow runs `yarn build` and publishes dist/ to
GitHub Pages on every push to main.
Why: main and the public site stay the same without a manual step. It costs
a workflow file, and Vite needs `base: ""` so asset paths work under the
repository's subfolder.
Rejected: pushing a locally built dist/ to a gh-pages branch, because every
release would need a manual build and push.

## 2026-12-15: Podman fix kept out of Git
Decision: the Fedora/Podman fix lives in compose.override.yaml, which is in
.gitignore.
Why: only the Fedora machine needs it, and it runs the container as root.
Rejected: changing compose.yaml, which would affect every machine.

## 2026-12-15: Stack fixed by the course
Decision: Vue 3, Vue Router, Tailwind 4 and Vite 8, with no server in
semester 1. The full list is in docs/product-spec.md, section 2.
Why: the course requires it. It replaced the spec's earlier Next.js plan.
Rejected: Next.js with TypeScript (spec version 0.2).

## 2026-12-15: Hash routing
Decision: Vue Router uses hash history (`/#/reports`).
Why: GitHub Pages serves only static files, so a reload on `/reports` would
give a 404. It costs a `#` in every address.
Rejected: HTML5 history, which needs a server rewrite rule.
