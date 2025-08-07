# Dockerfile

# 1. Use official Node.js image
FROM node:18-alpine

# 2. Set working directory
WORKDIR /app

# 3. Install dependencies
COPY package.json package-lock.json ./
RUN npm install

# 4. Copy the rest of the project
COPY . .

# 5. Generate Prisma client (for build)
RUN npx prisma generate

# 6. Build the Next.js app
RUN npm run build

# 7. Set environment variables and start
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]
