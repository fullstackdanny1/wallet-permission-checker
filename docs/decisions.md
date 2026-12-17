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

## 2026-12-17: Dark Gruvbox theme with a #689d6a accent
Decision: the whole interface uses the Gruvbox dark hard palette, defined
once in src/style.css, with the faded aqua #689d6a as the main accent.
Why: the owner's choice of look. Buttons in the accent color use dark text,
because white on #689d6a is too faint to read (about 3:1).
Rejected: the default blue light theme of the skeleton.

## 2026-12-17: A demo sign-in page in Status 1
Decision: screen 9 (/sign-in) is built early as a demo: an email from the
sample accounts plus any password signs in; the role hides links and
redirects /reports and /review to the sign-in page.
Why: the owner wants the roles visible in the demo. It protects nothing:
there is no server, the password is never checked, stored or sent, and a
reload signs out. The page says not to use a real password.
Rejected: a role picker without a password field (safer, but less like the
real screen); leaving sign-in for Status 4 as the product spec planned.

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
