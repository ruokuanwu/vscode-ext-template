FROM oven/bun:1.3.6 AS bun
FROM node:22-bookworm-slim AS build

COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY README.md tsconfig.json vite.config.ts ./
COPY src/ src/
RUN bun run package

FROM scratch
COPY --from=build /app/extension.vsix /extension.vsix
