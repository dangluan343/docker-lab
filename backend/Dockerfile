# 1. Base Image: Choose a lightweight Node.js Alpine base image
# Alpine is a security-oriented, lightweight Linux distribution (~5MB in size).
FROM node:20-alpine

# 2. Working Directory: Set the active working directory inside the container
# All subsequent commands (COPY, RUN, CMD) will be run relative to this folder.
WORKDIR /usr/src/app

# 3. Cache Optimization (Layering):
# Copy package files first. Docker caches layers. By copying only package.json first,
# Docker will reuse the cached dependency layer unless package.json actually changes.
COPY package*.json ./

# 4. Build/Run dependency installation
# Install only production dependencies inside the container to keep image size small.
RUN npm install --only=production

# 5. Copy Source Code:
# Copy the rest of your application code into the container.
COPY . .

# 6. Documentation: Document the port the container intends to run on at runtime
# Note: EXPOSE is purely informational; it does NOT actually publish the port.
EXPOSE 5000

# 7. Runtime Command: Specify the command to execute when the container starts
# CMD is the default instruction that runs when the container is run.
CMD ["npm", "start"]
