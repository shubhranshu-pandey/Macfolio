# ─────────────────────────────────────────────────────────────
# Stage 1 — build
# ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency manifests first for better layer caching
COPY package.json package-lock.json* ./

# Install all dependencies (including devDependencies needed for build)
RUN npm ci --ignore-scripts

# Copy the rest of the source
COPY . .

# Type-check + build
RUN npm run build

# ─────────────────────────────────────────────────────────────
# Stage 2 — serve
# ─────────────────────────────────────────────────────────────
FROM nginx:1.27-alpine AS runner

# Remove the default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Add a minimal config that handles SPA routing
COPY nginx.conf /etc/nginx/conf.d/portfolio.conf

# Copy the built assets from stage 1
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# nginx runs in the foreground
CMD ["nginx", "-g", "daemon off;"]
