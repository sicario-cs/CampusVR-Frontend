# ---- 1) Build the React app ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- 2) Serve it with nginx ----
FROM nginx:stable-alpine

# Self-signed certificate: WebXR only works over HTTPS, so the Meta Quest browser
# needs https://<your-pc-ip>:8443 (accept the browser warning once).
RUN apk add --no-cache openssl \
  && mkdir -p /etc/nginx/certs \
  && openssl req -x509 -nodes -newkey rsa:2048 -days 365 -subj "/CN=campus-explorer" \
     -keyout /etc/nginx/certs/key.pem -out /etc/nginx/certs/cert.pem

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80 443

# Docker marks the container "healthy" once nginx answers
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --start-interval=1s \
  CMD wget -qO /dev/null http://127.0.0.1/ || exit 1
