FROM node:22-bookworm-slim

WORKDIR /app

# Install native build tools
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application files
COPY server.js ./
COPY public ./public

# Create database directory
RUN mkdir -p /app/data

ENV NODE_ENV=production
ENV DB_PATH=/app/data/tasks.db

EXPOSE 3000

CMD ["npm", "start"]
