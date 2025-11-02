# atelier-ui/worker/Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

EXPOSE 3001

CMD ["node", "server.js"]