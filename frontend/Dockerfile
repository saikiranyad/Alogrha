# Step 1: Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .

RUN npm run build

# Step 2: Production stage (Nginx)
FROM nginx:alpine

# Copy built files to Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose frontend port
EXPOSE 80

# Default command
CMD ["nginx", "-g", "daemon off;"]
