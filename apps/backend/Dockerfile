FROM node:24-alpine

RUN npm install -g pnpm

WORKDIR /app

ENV CI=true
ENV NPM_CONFIG_NODE_LINKER=hoisted
ENV NODE_ENV=production

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./

COPY ./apps/backend/package.json ./apps/backend/

RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 3001

CMD ["pnpm", "--filter", "backend", "run", "start"]
