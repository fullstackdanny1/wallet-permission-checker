# Development environment

How to start the project. This is the page the agent must find when asked
"how do I start the project?".

Write commands exactly as they are typed. If a command differs on Windows,
give both versions.

## Requirements

- Git.
- Docker with Compose v2 (the `docker compose` command): Docker Desktop on
  Windows and macOS, Docker Engine or Podman on Linux.

Node and Yarn are not needed on the host. The image (.docker/Dockerfile) has
Node 24.22.1 on Alpine 3.24, and corepack gives it Yarn 4.18.1, the version
pinned in package.json. Dependencies go to node_modules/ (.yarnrc.yml).

## Start

The same commands work on Linux, macOS and Windows (PowerShell or cmd):

```
docker compose up -d --build
docker compose exec app yarn install
docker compose exec app yarn dev
```

The app opens at http://localhost:5173.

The first command builds the image and starts the `app` container, which
mounts the repository at /app. `yarn install` is needed the first time and
after package.json changes. `yarn dev` runs Vite with `--host`, so the browser
on the host reaches it through port 5173.

Other commands, all run inside the container:

```
docker compose exec app yarn build      # production build into dist/
docker compose exec app yarn preview    # serves dist/ at http://localhost:5173
docker compose exec app sh              # a shell in the container
```

Stop `yarn dev` before `yarn preview`: both use port 5173.

## Stop

Press Ctrl+C in the terminal running `yarn dev`, then:

```
docker compose down
```

## Common problems

### Fedora with Podman: files in /app cannot be read

On Fedora, `docker compose` runs through Podman. SELinux and Podman's user
mapping blocked the container from reading the mounted files, for example
package.json. Fix: create `compose.override.yaml` in the repository root.
Compose reads it automatically:

```yaml
services:
   app:
     user: "0:0"
     security_opt:
       - label=disable
```

The file is in .gitignore because only this machine needs it. Do not commit
it: on Docker it would run the container as root for everyone.
