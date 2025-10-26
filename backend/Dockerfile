# Use Node.js LTS as base
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all source files
COPY . .

# Expose backend port
EXPOSE 5000

# Set environment variables (can be overridden by docker-compose)
ENV PORT=5000
ENV MONGO_URI=mongodb://mongo:27017/saasdb
ENV JWT_SECRET=supersecret
ENV HMAC_SECRET=hmac_key_123

# Start server
CMD ["node", "server.js"]
