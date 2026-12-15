
# 1. Select the base image
FROM node:24-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files first
COPY package*.json ./

# 4. Install production dependencies
RUN npm ci --omit=dev

# 5. Copy application source code
COPY server.js ./

# 6. Set environment variables
ENV NODE_ENV=production

# 7. Document the application port
EXPOSE 3000

# 8. Start the application
CMD ["npm", "start"]
