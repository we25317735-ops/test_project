FROM node:18-alpine

WORKDIR /app

# 安裝依賴
COPY package*.json ./
RUN npm install --production

# 複製程式碼
COPY . .

# 開放 3005 port
EXPOSE 3005

# 正式啟動 Express
CMD ["npm", "start"]
