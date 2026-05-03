FROM node:24

WORKDIR /mybackend

COPY package*.json ./

RUN npm install

COPY . .

CMD [ "npm","run","dev" ]