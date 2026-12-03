# Use an existing node alpine image as a base image.
FROM node:20-alpine

# Set the working directory.
WORKDIR /app

# Copy the package.json file.
COPY package.json package-lock.json .npmrc ./

# Install application dependencies.
RUN npm ci

# Copy the rest of the application files.
COPY . .

# Build the Next.js app.
RUN npm run build

# Expose the port.
EXPOSE 3000

# Run the application.
CMD ["npm", "start"]
