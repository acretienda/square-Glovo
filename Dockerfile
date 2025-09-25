# Etapa 1: Node build
FROM node:20 AS build

WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install
COPY backend ./backend
COPY frontend ./frontend

# Etapa 2: Servir frontend con Nginx + backend Node
FROM nginx:alpine
COPY --from=build /app/frontend /usr/share/nginx/html
COPY --from=build /app/backend /app/backend
RUN apk add --no-cache nodejs npm
WORKDIR /app/backend
EXPOSE 3000 80
CMD sh -c "node server.js & nginx -g 'daemon off;'"