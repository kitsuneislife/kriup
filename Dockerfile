# Production image for the self-contained demo (docker-compose.demo.yml). On start it applies
# the migrations, creates the demo accounts (skipped when they exist) and serves the build.
FROM node:22-alpine
WORKDIR /app
ENV pnpm_config_pm_on_fail=ignore CI=true
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .
RUN pnpm build
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
CMD ["sh", "-c", "pnpm db:migrate && pnpm db:seed && node build"]
