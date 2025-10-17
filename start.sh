#!/bin/bash

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 读取全局配置
if [ -f .env.global ]; then
  export $(cat .env.global | grep -v '^#' | xargs)
fi

# 菜单函数
show_menu() {
  echo -e "${BLUE}================================${NC}"
  echo -e "${BLUE}  Todo App 启动管理器${NC}"
  echo -e "${BLUE}================================${NC}"
  echo ""
  echo -e "${GREEN}数据库管理:${NC}"
  echo "  1) 启动数据库 (Docker)"
  echo "  2) 停止数据库"
  echo "  3) 查看数据库日志"
  echo "  4) 重置数据库（清空所有数据）"
  echo ""
  echo -e "${GREEN}后端服务:${NC}"
  echo "  5) 启动 Node.js 后端 (端口 5001)"
  echo "  6) 启动 Python/FastAPI 后端 (端口 5000)"
  echo "  7) 启动 Go 后端 (端口 5002)"
  echo "  8) 启动 Java 后端 (端口 5003)"
  echo ""
  echo -e "${GREEN}前端服务:${NC}"
  echo "  9) 启动 React 前端 (端口 5173)"
  echo ""
  echo -e "${GREEN}快捷启动:${NC}"
  echo "  10) 全栈启动: React + FastAPI (推荐)"
  echo "  11) 全栈启动: React + Node.js"
  echo "  12) 全栈启动: React + Go"
  echo "  13) 全栈启动: React + Java"
  echo ""
  echo "  0) 退出"
  echo ""
  echo -e "${BLUE}================================${NC}"
  read -p "请选择操作 [0-13]: " choice
}

# 启动数据库
start_database() {
  echo -e "${YELLOW}正在启动数据库...${NC}"
  docker-compose up -d postgres
  echo -e "${GREEN}✅ 数据库已启动${NC}"
  echo -e "数据库地址: localhost:5432"
  echo -e "数据库名: todo_app"
  echo -e "用户名: todo_user"
  echo -e "密码: todo_password_2024"
}

# 停止数据库
stop_database() {
  echo -e "${YELLOW}正在停止数据库...${NC}"
  docker-compose down
  echo -e "${GREEN}✅ 数据库已停止${NC}"
}

# 查看数据库日志
view_logs() {
  docker-compose logs -f postgres
}

# 重置数据库
reset_database() {
  read -p "⚠️  确定要重置数据库吗？所有数据将被清空 [y/N]: " confirm
  if [ "$confirm" = "y" ] || [ "$confirm" = "Y" ]; then
    echo -e "${YELLOW}正在重置数据库...${NC}"
    docker-compose down -v
    docker-compose up -d postgres
    sleep 3
    echo -e "${GREEN}✅ 数据库已重置${NC}"
  fi
}

# 启动 Node.js 后端
start_node() {
  echo -e "${YELLOW}正在启动 Node.js 后端...${NC}"
  cd backend-node
  
  # 更新 .env 文件
  cat > .env << EOF
PORT=5001
DATABASE_URL=${DATABASE_URL}
JWT_SECRET=${JWT_SECRET}
JWT_EXPIRES_IN=${JWT_EXPIRES_IN}
FRONTEND_URL=${FRONTEND_URL}
NODE_ENV=development
EOF
  
  pnpm install
  pnpm run dev &
  echo -e "${GREEN}✅ Node.js 后端已启动 (http://localhost:5001)${NC}"
  cd ..
}

# 启动 Python/FastAPI 后端
start_python() {
  echo -e "${YELLOW}正在启动 Python/FastAPI 后端...${NC}"
  cd backend-python
  
  # 创建虚拟环境（如果不存在）
  if [ ! -d "venv" ]; then
    python3 -m venv venv
  fi
  
  # 激活虚拟环境
  source venv/bin/activate
  
  # 安装依赖
  pip install -r requirements.txt
  
  # 更新 .env 文件
  cat > .env << EOF
DATABASE_URL=${DATABASE_URL}
JWT_SECRET=${JWT_SECRET}
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
FRONTEND_URL=${FRONTEND_URL}
EOF
  
  # 启动服务
  uvicorn app.main:app --reload --host 0.0.0.0 --port 5000 &
  echo -e "${GREEN}✅ Python/FastAPI 后端已启动 (http://localhost:5000)${NC}"
  echo -e "${BLUE}📚 API文档: http://localhost:5000/docs${NC}"
  cd ..
}

# 启动 Go 后端
start_go() {
  echo -e "${YELLOW}正在启动 Go 后端...${NC}"
  cd backend-go
  
  # 更新 .env 文件
  cat > .env << EOF
PORT=5002
DATABASE_URL=${DATABASE_URL}
JWT_SECRET=${JWT_SECRET}
FRONTEND_URL=${FRONTEND_URL}
EOF
  
  go run cmd/server/main.go &
  echo -e "${GREEN}✅ Go 后端已启动 (http://localhost:5002)${NC}"
  cd ..
}

# 启动 Java 后端
start_java() {
  echo -e "${YELLOW}正在启动 Java/Spring Boot 后端...${NC}"
  cd backend-java
  
  # 更新 application.yml
  cat > src/main/resources/application.yml << EOF
server:
  port: 5003

spring:
  datasource:
    url: ${DATABASE_URL}
    username: ${DB_USER}
    password: ${DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true

jwt:
  secret: ${JWT_SECRET}
  expiration: 86400000

cors:
  allowed-origins: ${FRONTEND_URL}
EOF
  
  ./mvnw spring-boot:run &
  echo -e "${GREEN}✅ Java/Spring Boot 后端已启动 (http://localhost:5003)${NC}"
  cd ..
}

# 启动 React 前端
start_react() {
  echo -e "${YELLOW}正在启动 React 前端...${NC}"
  cd frontend-react
  
  # 安装依赖
  pnpm install
  
  # 启动开发服务器
  pnpm run dev &
  echo -e "${GREEN}✅ React 前端已启动 (http://localhost:5173)${NC}"
  cd ..
}

# 全栈启动函数
start_fullstack() {
  backend=$1
  start_database
  sleep 3
  
  case $backend in
    node)
      start_node
      ;;
    python)
      start_python
      ;;
    go)
      start_go
      ;;
    java)
      start_java
      ;;
  esac
  
  sleep 2
  start_react
  
  echo ""
  echo -e "${GREEN}================================${NC}"
  echo -e "${GREEN}🎉 全栈应用已启动！${NC}"
  echo -e "${GREEN}================================${NC}"
  echo -e "前端: ${BLUE}http://localhost:5173${NC}"
  echo -e "后端: ${BLUE}http://localhost:500X${NC} (根据选择的后端)"
  echo -e "数据库: ${BLUE}localhost:5432${NC}"
  echo ""
  echo -e "${YELLOW}按 Ctrl+C 停止所有服务${NC}"
  
  # 等待用户中断
  wait
}

# 主循环
while true; do
  show_menu
  
  case $choice in
    1) start_database ;;
    2) stop_database ;;
    3) view_logs ;;
    4) reset_database ;;
    5) start_node ;;
    6) start_python ;;
    7) start_go ;;
    8) start_java ;;
    9) start_react ;;
    10) start_fullstack python ;;
    11) start_fullstack node ;;
    12) start_fullstack go ;;
    13) start_fullstack java ;;
    0) 
      echo -e "${GREEN}再见！${NC}"
      exit 0
      ;;
    *)
      echo -e "${RED}无效选择，请重试${NC}"
      ;;
  esac
  
  echo ""
  read -p "按回车键继续..."
done