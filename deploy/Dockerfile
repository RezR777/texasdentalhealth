FROM node:18-alpine
WORKDIR /app
COPY backend/node-api/package.json ./backend/node-api/
COPY backend/node-api/server.js ./backend/node-api/
COPY frontend/public ./frontend/public
COPY frontend/data ./frontend/data
WORKDIR /app/backend/node-api
RUN npm install --production
ENV PORT=4000
EXPOSE 4000
CMD ["node", "server.js"]
