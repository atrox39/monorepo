FROM node:24.15-alpine AS builder

RUN npm install -g pnpm

WORKDIR /app

ENV CI=true
ENV NPM_CONFIG_NODE_LINKER=hoisted

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./

COPY ./apps/frontend/package.json ./apps/frontend/

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm --filter frontend build

FROM nginx:stable-alpine

COPY --from=builder /app/apps/frontend/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
