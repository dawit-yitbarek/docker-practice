# Use official Node image
FROM node:18

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json & package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the code
COPY . .

# Expose port 5000 to the outside
EXPOSE 5000

# Start the server
CMD ["npm", "run", "start"]