FROM registry.access.redhat.com/ubi9/nodejs-22
WORKDIR /opt/app-root/src
COPY --chown=1001:0 package*.json ./
RUN npm ci --omit=dev
COPY --chown=1001:0 . .
RUN mkdir -p uploads/venues && chmod -R g+w uploads
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.js"]
