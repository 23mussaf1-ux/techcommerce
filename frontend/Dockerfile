# -------- Builder --------
FROM node:20-bullseye AS builder
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
# If this is a React app, uncomment:
# RUN npm run build

# -------- Runtime --------
FROM gcr.io/distroless/nodejs20-debian12
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000
COPY --from=builder /app /app
EXPOSE 3000
USER 65532:65532
CMD ["server.js"]
