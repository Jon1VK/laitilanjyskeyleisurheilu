FROM node:24.22.1-alpine AS base
RUN apk add openssl
RUN corepack enable && corepack prepare pnpm@12.15.0 --activate
WORKDIR /app
COPY ./package.json ./pnpm-lock.yaml ./pnpm-workspace.yaml ./
COPY ./prisma/schema.prisma ./prisma/
RUN pnpm install --frozen-lockfile
RUN chown -R node /root
RUN chown -R node node_modules

FROM base AS prisma-migrate
RUN apk add postgresql-client
CMD ["pnpm", "run", "prisma", "migrate", "dev"]

FROM base AS prisma-studio
CMD ["pnpm", "run", "prisma", "studio"]

FROM base AS development
CMD ["pnpm", "run", "dev"]