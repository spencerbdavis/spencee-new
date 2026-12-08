# syntax=docker/dockerfile:1
# spencee-new (www.spenc.ee) for Coolify on ks2 (built on ks1): Next.js standalone, multi-stage.
# Replaces nixpacks (~2 GB image, dependencies reinstalled every push). npm ci stays cached until package-lock.json
# changes; SOURCE_COMMIT is declared after it so a new commit doesn't invalidate it (inject_build_args is off).
FROM node:22-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,id=spencee-new-npm,target=/root/.npm npm ci --no-audit --no-fund

FROM node:22-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG SOURCE_COMMIT=dev
# NEXT_DEPLOYMENT_ID: clients of an old build hard-reload instead of mixing versions (ks2 rolling deploys).
RUN --mount=type=cache,id=spencee-new-next,target=/app/.next/cache NEXT_DEPLOYMENT_ID=$SOURCE_COMMIT npm run build

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
ARG SOURCE_COMMIT=dev
ENV SOURCE_COMMIT=$SOURCE_COMMIT
EXPOSE 3000
# /deploykit (mounted on ks2) merges .next/static into the shared asset dir, warms up, and drains on SIGTERM.
CMD ["sh", "-c", "if [ -f /deploykit/run.sh ]; then exec sh /deploykit/run.sh spencee-new .next/static node server.js; else exec node server.js; fi"]
