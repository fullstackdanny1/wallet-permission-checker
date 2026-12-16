# Conventions

How code is written and committed here. Read this before writing code or
making a commit.

## Language

Code, comments, commit messages and the files in docs/ are written in English.
Text the user sees is in Romanian, copied from the specs word for word.

## Code style

- No linter or formatter yet: ESLint and Prettier arrive with Status 2. Until
  then follow .editorconfig: UTF-8, LF, two-space indentation, a final newline.
- Vue 3 single-file components with the Composition API and `<script setup>`,
  in JavaScript. TypeScript comes with Status 3.
- Style with Tailwind utility classes in the template, not separate CSS files.
- Icons come from bootstrap-icons. A risk level always has an icon and text,
  never color alone.
- Never use `v-html`. Token names, websites and report text are untrusted:
  show them as plain text, websites with `[.]` instead of the dot.

## Branches

main always works. One branch per task, named feature/<short-name>.

## Commit messages

One line in the imperative, under 72 characters: "Add the wallet check form".
