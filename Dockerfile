#parent image official node.js runtime
FROM node:24-alpine

#set working dir in container
WORKDIR /app

#copy package.json and package-lock. json to container, copies all package.json files into . => working dir (/app)
COPY  package*.json .

#installs all dependencies
RUN npm install

#copy rest of app code from current folder(/backend3) to dest folder(/app)
COPY . .

#expose port that app runs on
EXPOSE 5000

#define command to run application
CMD [ "node", "./src/server.js" ]