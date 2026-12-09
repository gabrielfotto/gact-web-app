# syntax=docker/dockerfile:1
#
#   docker build \
#     --build-arg NEXT_PUBLIC_API_URL=https://gact.portfolio.ottodev.me/api \
#     --build-arg NEXT_PUBLIC_OBSERVE_KEY=pk_... \
#     -t ottodev/gact-web-app:latest .
#
# NEXT_PUBLIC_* entram no bundle no build — passe os valores de produção aqui.

ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS builder
WORKDIR /app
COPY . .

ARG NEXT_PUBLIC_API_URL=https://gact.portfolio.ottodev.me/api
ARG NEXT_PUBLIC_OBSERVE_KEY=
ARG NEXT_PUBLIC_OBSERVE_RELEASE=

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_OBSERVE_KEY=$NEXT_PUBLIC_OBSERVE_KEY
ENV NEXT_PUBLIC_OBSERVE_RELEASE=$NEXT_PUBLIC_OBSERVE_RELEASE
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

RUN addgroup -g 1001 -S nodejs \
	&& adduser -S -u 1001 -G nodejs nodejs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nodejs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nodejs:nodejs /app/.next/static ./.next/static

USER nodejs
EXPOSE 3000
CMD ["node", "server.js"]
