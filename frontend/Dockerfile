# 1. Base Image: Choose standard lightweight Node.js Alpine
FROM node:20-alpine

# 2. Set the working directory inside the container
WORKDIR /usr/src/app

# 3. Copy package details first (optimizes build caching)
COPY package*.json ./

# 4. Install production dependencies (Express static server)
RUN npm install --only=production

# 5. Copy the HTML dashboard and server script
COPY . .

# 6. Document the port (3000 is our static web server port)
EXPOSE 3000

# 7. Start command
CMD ["npm", "start"]
