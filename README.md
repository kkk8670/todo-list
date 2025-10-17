# todo-list

practise fullstack

todo-fullstack-app/
├── frontend-react/              # React前端（Vite）
├── backend-node/                # Node.js后端
├── backend-python/              # FastAPI后端
├── backend-go/                  # Go后端
├── backend-java/                # Java后端
├── .env.global                  # 全局配置
├── start.sh                     # 统一启动脚本（Mac/Linux）
├── docker-compose.yml           # Docker统一管理（推荐）
└── README.md

## frontend

### react
 

### next
 

## backend

### node

### python

```
source venv/bin/activate

uvicorn app.main:app --reload --port 5000
```

## database

```
# 启动数据库（后台运行）
docker-compose up -d postgres

# 查看数据库日志
docker-compose logs -f postgres

# 停止数据库
docker-compose down

# 完全清除数据库数据（重新开始）
docker-compose down -v

# 使用 psql 连接测试
docker exec -it todo-postgres psql -U todo_user -d todo_app

# 在 psql 中执行
\dt  # 查看所有表
\q   # 退出
```

## 后端语言对比概括文档
项目背景
项目名称: Todo 任务管理系统（全栈项目）
目标: 创建一个包含用户认证、任务管理、分类标签的全栈应用，用于学习和对比不同后端技术栈的实现方式。
核心功能:

用户注册/登录（JWT认证）
任务的增删改查（CRUD）
任务分类管理
任务标签系统（多对多关系）
用户个人资料管理

数据库: PostgreSQL
前端: React (Vite) 或 Next.js App Router

涵盖的知识点清单
必须实现的知识点
认证与安全

✅ JWT认证: Token生成、验证、刷新机制
✅ 密码加密: bcrypt 或等效库
✅ CORS配置: 跨域资源共享
✅ 输入验证: 防止 XSS、SQL注入
✅ 中间件: 认证中间件、错误处理中间件

API设计

✅ RESTful API: 标准HTTP方法（GET, POST, PUT, DELETE, PATCH）
✅ 资源命名: 使用名词，复数形式（/api/todos）
✅ HTTP状态码: 正确使用200, 201, 400, 401, 404, 500等
✅ 统一响应格式: JSON格式，包含data、error、message

数据库操作

✅ 连接池管理: 复用数据库连接
✅ CRUD操作: 增删改查的实现
✅ 关系查询: JOIN操作，处理外键关系
✅ 事务处理: ACID特性保证
✅ N+1查询问题: 故意制造并在后续优化

异步处理

✅ 异步操作: 数据库查询的异步处理
✅ 错误处理: try-catch、错误传播
✅ Promise/Future模式: 根据语言特性

性能优化点（初始版本故意不优化）

🔴 无索引查询: 后续添加数据库索引
🔴 N+1问题: 初始版本存在，后续用JOIN优化
🔴 无缓存: 后续添加Redis缓存
🔴 无分页: 后续实现分页和过滤


数据库Schema（统一使用）
sql-- 用户表
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 分类表
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 任务表
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  due_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 标签表
CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 任务标签关联表（多对多）
CREATE TABLE todo_tags (
  todo_id INTEGER NOT NULL REFERENCES todos(id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (todo_id, tag_id)
);

-- 索引（优化阶段添加）
-- CREATE INDEX idx_todos_user_id ON todos(user_id);
-- CREATE INDEX idx_todos_category_id ON todos(category_id);
-- CREATE INDEX idx_todos_status ON todos(status);
-- CREATE INDEX idx_categories_user_id ON categories(user_id);
```

---

## API端点规范（所有语言统一）

### 认证相关 (`/api/auth`)
```
POST   /api/auth/register        # 用户注册
POST   /api/auth/login           # 用户登录
POST   /api/auth/refresh         # 刷新Token
GET    /api/auth/me              # 获取当前用户信息
PUT    /api/auth/profile         # 更新用户资料
POST   /api/auth/change-password # 修改密码
POST   /api/auth/logout          # 登出（可选）
```

### 任务相关 (`/api/todos`) - 需要认证
```
GET    /api/todos                # 获取当前用户的所有任务
POST   /api/todos                # 创建新任务
GET    /api/todos/:id            # 获取单个任务详情
PUT    /api/todos/:id            # 更新任务（完整更新）
PATCH  /api/todos/:id            # 部分更新任务
DELETE /api/todos/:id            # 删除任务
GET    /api/todos/stats          # 获取任务统计信息
```

### 分类相关 (`/api/categories`) - 需要认证
```
GET    /api/categories           # 获取当前用户的所有分类
POST   /api/categories           # 创建新分类
PUT    /api/categories/:id       # 更新分类
DELETE /api/categories/:id       # 删除分类
```

### 标签相关 (`/api/tags`) - 需要认证
```
GET    /api/tags                 # 获取所有标签
POST   /api/tags                 # 创建新标签
DELETE /api/tags/:id             # 删除标签
POST   /api/todos/:id/tags       # 为任务添加标签
DELETE /api/todos/:id/tags/:tagId # 移除任务的标签

统一响应格式
成功响应
json{
  "success": true,
  "data": {
    // 实际数据
  },
  "message": "Operation successful" // 可选
}
错误响应
json{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": {} // 可选，如验证错误详情
  }
}
分页响应
json{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 100,
      "totalPages": 5
    }
  }
}

环境变量配置（所有语言）
env# 服务器配置
PORT=5000
NODE_ENV=development  # 或 ENVIRONMENT=development

# 数据库配置
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=todo_user
DB_PASSWORD=your_password_here

# 或使用完整连接字符串
DATABASE_URL=postgresql://todo_user:your_password@localhost:5432/todo_app

# JWT配置
JWT_SECRET=your_super_secret_key_at_least_32_characters_long
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=another_secret_key_for_refresh_tokens
JWT_REFRESH_EXPIRES_IN=7d

# CORS配置
FRONTEND_URL=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# Redis（优化阶段）
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# 日志级别
LOG_LEVEL=debug  # debug, info, warn, error

四种语言的特点对比
1. Node.js + Express
优势:

前后端都用JavaScript，学习曲线平缓
npm生态系统庞大
异步I/O性能好，适合I/O密集型应用
代码简洁，快速开发

劣势:

单线程，CPU密集型任务性能差
回调地狱（虽然有async/await缓解）
类型安全需要TypeScript

适用场景:

快速原型开发
I/O密集型应用（API服务、实时应用）
全栈JavaScript开发

关键依赖:
json{
  "express": "^4.18.2",
  "pg": "^8.11.3",
  "jsonwebtoken": "^9.0.2",
  "bcrypt": "^5.1.1",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "express-validator": "^7.0.1"
}

2. Python + FastAPI
优势:

代码最简洁易读
自动生成API文档（Swagger/OpenAPI）
强大的类型提示（Pydantic）
异步性能优秀（基于Starlette和Uvicorn）
Python生态丰富（数据处理、ML等）

劣势:

相比Go/Java性能略低
GIL限制多线程性能
部署相对复杂（需要ASGI服务器）

适用场景:

现代API开发
需要数据处理/分析的应用
快速开发和原型验证
需要AI/ML集成的应用

关键依赖:
txtfastapi==0.104.1
uvicorn[standard]==0.24.0
sqlalchemy==2.0.23
psycopg2-binary==2.9.9
pydantic[email]==2.5.0
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
alembic==1.12.1

3. Go + Gin/Echo
优势:

编译型语言，性能极佳
内置并发支持（goroutine）
静态类型，编译时检查
单一可执行文件，部署简单
内存占用小

劣势:

错误处理冗长（需要显式检查）
泛型支持较晚（Go 1.18+）
生态相对较小
学习曲线稍陡

适用场景:

高性能API服务
微服务架构
云原生应用
需要高并发的应用

关键依赖:
gogithub.com/gin-gonic/gin v1.9.1
github.com/lib/pq v1.10.9
github.com/golang-jwt/jwt/v5 v5.0.0
golang.org/x/crypto v0.14.0
github.com/joho/godotenv v1.5.1

4. Java + Spring Boot
优势:

企业级成熟框架
强大的依赖注入（IoC）
丰富的生态系统
强类型安全
Spring Security集成完善
ORM（JPA/Hibernate）功能强大

劣势:

配置复杂（虽然Spring Boot简化了）
启动时间较慢
内存占用较大
代码冗长（虽然Lombok可缓解）

适用场景:

大型企业应用
复杂业务逻辑
需要强事务管理
长期维护的项目

关键依赖:
xmlspring-boot-starter-web
spring-boot-starter-security
spring-boot-starter-data-jpa
postgresql
jjwt-api (JWT)
spring-boot-starter-validation
```

---

## 各语言项目结构对比

### Node.js 结构
```
backend-node/
├── src/
│   ├── config/         # 配置
│   ├── middleware/     # 中间件
│   ├── routes/         # 路由定义
│   ├── controllers/    # 控制器（处理请求）
│   ├── models/         # 数据模型
│   ├── services/       # 业务逻辑
│   ├── utils/          # 工具函数
│   └── server.js       # 入口文件
```

### Python/FastAPI 结构
```
backend-python/
├── app/
│   ├── api/            # API端点
│   ├── core/           # 核心配置
│   ├── models/         # SQLAlchemy模型
│   ├── schemas/        # Pydantic schemas
│   ├── crud/           # CRUD操作
│   ├── middleware/     # 中间件
│   └── main.py         # 入口文件
```

### Go 结构
```
backend-go/
├── cmd/server/         # 应用入口
├── internal/
│   ├── config/         # 配置
│   ├── middleware/     # 中间件
│   ├── models/         # 数据模型
│   ├── repository/     # 数据访问层
│   ├── service/        # 业务逻辑
│   ├── handler/        # HTTP处理器
│   └── dto/            # 数据传输对象
```

### Java/Spring Boot 结构
```
backend-java/
├── src/main/java/com/todoapp/
│   ├── config/         # 配置类
│   ├── controller/     # 控制器
│   ├── service/        # 服务层
│   ├── repository/     # 数据访问层（JPA）
│   ├── model/          # 实体和DTO
│   ├── security/       # 安全配置
│   └── exception/      # 异常处理

关键实现对比示例
1. JWT 中间件对比
Node.js:
javascriptconst authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};
Python/FastAPI:
pythonasync def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
        user_id: int = payload.get("sub")
        if user_id is None:
            raise credentials_exception
        return user_id
    except JWTError:
        raise credentials_exception
Go:
gofunc AuthMiddleware() gin.HandlerFunc {
    return func(c *gin.Context) {
        tokenString := c.GetHeader("Authorization")
        if tokenString == "" {
            c.JSON(401, gin.H{"error": "No token"})
            c.Abort()
            return
        }
        
        token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
            return []byte(os.Getenv("JWT_SECRET")), nil
        })
        
        if err != nil || !token.Valid {
            c.JSON(401, gin.H{"error": "Invalid token"})
            c.Abort()
            return
        }
        
        claims := token.Claims.(jwt.MapClaims)
        c.Set("userId", claims["userId"])
        c.Next()
    }
}
Java/Spring Boot:
java@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) {
        String token = extractToken(request);
        if (token != null && jwtTokenProvider.validateToken(token)) {
            Long userId = jwtTokenProvider.getUserIdFromToken(token);
            UsernamePasswordAuthenticationToken authentication = 
                new UsernamePasswordAuthenticationToken(userId, null, authorities);
            SecurityContextHolder.getContext().setAuthentication(authentication);
        }
        filterChain.doFilter(request, response);
    }
}

2. 数据库查询对比（获取带分类的任务列表）
Node.js (pg):
javascript// N+1 问题版本（初始）
const todos = await pool.query(
  'SELECT * FROM todos WHERE user_id = $1',
  [userId]
);

for (let todo of todos.rows) {
  const category = await pool.query(
    'SELECT * FROM categories WHERE id = $1',
    [todo.category_id]
  );
  todo.category = category.rows[0];
}

// 优化版本（JOIN）
const result = await pool.query(`
  SELECT t.*, c.name as category_name
  FROM todos t
  LEFT JOIN categories c ON t.category_id = c.id
  WHERE t.user_id = $1
  ORDER BY t.created_at DESC
`, [userId]);
Python/FastAPI (SQLAlchemy):
python# N+1 问题版本
todos = db.query(Todo).filter(Todo.user_id == user_id).all()
for todo in todos:
    todo.category  # 触发额外查询

# 优化版本（eager loading）
todos = db.query(Todo)\
    .options(joinedload(Todo.category))\
    .filter(Todo.user_id == user_id)\
    .all()
Go:
go// N+1 问题版本
rows, _ := db.Query("SELECT * FROM todos WHERE user_id = $1", userID)
for rows.Next() {
    var todo Todo
    rows.Scan(&todo.ID, &todo.UserID, ...)
    
    // 每个todo额外查询
    db.QueryRow("SELECT name FROM categories WHERE id = $1", 
        todo.CategoryID).Scan(&todo.CategoryName)
}

// 优化版本（JOIN）
query := `
    SELECT t.*, c.name as category_name
    FROM todos t
    LEFT JOIN categories c ON t.category_id = c.id
    WHERE t.user_id = $1
`
rows, _ := db.Query(query, userID)
Java/Spring Boot (JPA):
java// N+1 问题版本
List<Todo> todos = todoRepository.findByUserId(userId);
// 访问 todo.getCategory() 会触发额外查询

// 优化版本（fetch join）
@Query("SELECT t FROM Todo t LEFT JOIN FETCH t.category WHERE t.user.id = :userId")
List<Todo> findByUserIdWithCategory(@Param("userId") Long userId);

3. 密码加密对比
Node.js (bcrypt):
javascriptconst bcrypt = require('bcrypt');

// 加密
const hashedPassword = await bcrypt.hash(password, 10);

// 验证
const isValid = await bcrypt.compare(password, hashedPassword);
Python (passlib):
pythonfrom passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# 加密
hashed = pwd_context.hash(password)

# 验证
is_valid = pwd_context.verify(password, hashed)
Go (bcrypt):
goimport "golang.org/x/crypto/bcrypt"

// 加密
hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)

// 验证
err := bcrypt.CompareHashAndPassword(hashedPassword, []byte(password))
Java (Spring Security):
javaimport org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

// 加密
String hashedPassword = encoder.encode(password);

// 验证
boolean isValid = encoder.matches(password, hashedPassword);

故意制造的性能问题（用于后续优化）
1. N+1 查询问题
位置: 获取任务列表时查询分类信息
表现: 获取10个任务需要执行11次查询（1次获取任务 + 10次获取分类）
优化方案: 使用 JOIN 或 eager loading
2. 无数据库索引
位置: todos.user_id, todos.category_id, todos.status
表现: 查询速度随数据量增长线性下降
优化方案: 添加索引
sqlCREATE INDEX idx_todos_user_id ON todos(user_id);
CREATE INDEX idx_todos_category_id ON todos(category_id);
CREATE INDEX idx_todos_status ON todos(status);
```

### 3. 无缓存机制
**位置**: 频繁查询的用户信息、分类列表
**表现**: 每次请求都查询数据库
**优化方案**: 添加 Redis 缓存

### 4. 无分页
**位置**: 获取所有任务的接口
**表现**: 一次返回所有数据，数据量大时响应慢
**优化方案**: 实现分页和游标分页

### 5. 无请求限流
**位置**: 所有公开端点
**表现**: 容易被恶意请求攻击
**优化方案**: 添加 rate limiting 中间件

---

## 使用此文档开启新对话的模板
```
你好！我正在做一个全栈Todo应用项目，用于学习和对比不同后端技术栈。

**项目背景**:
- 前端：React (Vite)
- 数据库：PostgreSQL
- 我已经有了 [Node.js/Python/Go/Java] 版本的实现

**现在需要**:
我想实现 [Go/Java/Python/Node.js] 版本的后端，请参考以下文档：
[粘贴上面的"后端语言对比概括文档"]

**具体需求**:
1. 使用 [Go + Gin / Java + Spring Boot / Python + FastAPI / Node.js + Express]
2. 实现完整的用户认证（JWT）
3. 实现任务CRUD操作
4. 包含分类和标签功能
5. 故意制造N+1问题和无索引问题（后续优化）
6. 遵循文档中的API规范和数据库Schema

**请提供**:
1. 项目结构
2. 核心代码实现（分模块给出）
3. 配置文件示例
4. 启动和测试说明

我会逐步实现，请给我任务清单和代码示例。