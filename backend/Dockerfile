FROM node:20-alpine

# Installer build tools et libs nécessaires pour compiler certains modules
RUN apk add --no-cache \
    bash \
    git \
    curl \
    python3 \
    py3-pip \
    py3-numpy \
    py3-scikit-learn \
    py3-psycopg2 \
    make \
    g++ \
    libc-dev \
    openssl-dev \
    libffi-dev \
    linux-headers

WORKDIR /app

# Copier package.json et tsconfig.json pour cache Docker
COPY package*.json tsconfig.json ./

# Installer toutes les dépendances
RUN npm install

# Copier le code source
COPY src ./src
COPY src/public ./public
COPY algo ./algo
COPY secrets ./secrets

EXPOSE 3000

CMD ["npm", "start"]