# Build Stage
	FROM node:18-alpine AS build

	WORKDIR /app
	COPY package*.json ./
	RUN npm install
	COPY . .
	RUN npm run build
 
# Production Stage
	FROM nginx:stable-alpine AS production
	COPY --from=build /app/build /usr/share/nginx/html
	COPY default.conf /etc/nginx/conf.d/default.conf
	HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
	CMD wget --no-check-certificate -qO- https://localhost/ || exit 1
	CMD ["nginx", "-g", "daemon off;"]
