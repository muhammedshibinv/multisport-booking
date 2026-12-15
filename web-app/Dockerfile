# ---------- Stage 1: build the React (Vite) app ----------
# Vite 7 needs Node 20.19+ or 22+, so we use Node 22.
FROM registry.access.redhat.com/ubi9/nodejs-22 AS build
WORKDIR /opt/app-root/src

COPY --chown=1001:0 package*.json ./
RUN npm ci

COPY --chown=1001:0 . .

# The browser will call /api on the same site; nginx forwards it to the backend.
ENV VITE_API_URL=/api
RUN npm run build

# ---------- Stage 2: serve the built files with nginx ----------
# "unprivileged" nginx listens on 8080 and runs fine on OpenShift.
FROM docker.io/nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /opt/app-root/src/dist /usr/share/nginx/html

EXPOSE 8080
