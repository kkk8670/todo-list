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
 
pnpm run dev


### next
 

## backend

### node

### python

```
source venv/bin/activate

uvicorn app.main:app --reload --port 8000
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
## 全栈 Todo 应用项目 - 完整技术文档
项目概述
这是一个全栈任务管理系统（Todo App），用于学习和对比不同技术栈的实现。项目包含完整的用户认证、任务CRUD、分类管理等功能，并故意保留了一些性能问题用于后续优化学习。

技术栈
前端

框架: React 18 + Vite
路由: React Router v6
状态管理: Context API + Custom Hooks
HTTP客户端: Fetch API（自封装）
样式: 原生 CSS（CSS变量 + Flexbox/Grid）
工具库:

date-fns: 日期处理
lucide-react: 图标库（可选）



后端（当前实现）

框架: Python + FastAPI
数据库: PostgreSQL
ORM: SQLAlchemy
认证: JWT (python-jose)
密码加密: bcrypt (passlib)
数据验证: Pydantic
CORS: FastAPI CORS Middleware

数据库

PostgreSQL 15
使用 Docker 容器运行
包含完整的表关系设计

开发工具

包管理: pnpm（前端）、pip（后端）
容器化: Docker & Docker Compose
API文档: Swagger UI（FastAPI自动生成）


核心功能模块
1. 用户认证模块
功能：

用户注册（username, email, password）
用户登录（返回JWT token）
获取当前用户信息
修改密码
登出

API端点：
POST   /api/v1/auth/register
POST   /api/v1/auth/login
GET    /api/v1/auth/me
POST   /api/v1/auth/change-password
POST   /api/v1/auth/logout
```

**前端实现：**
- AuthContext（Context API）
- LoginForm 组件（受控表单）
- RegisterForm 组件（表单验证）
- ProtectedRoute 组件（路由守卫）

**安全措施：**
- 密码 bcrypt 加密存储
- JWT token 认证
- Token 存储在 localStorage
- 前端路由保护

---

### 2. Todo 管理模块
**功能：**
- 创建任务（title, description, status, priority, category, due_date）
- 获取任务列表（支持分页和过滤）
- 获取单个任务详情
- 更新任务（完整更新 PUT / 部分更新 PATCH）
- 删除任务
- 切换任务状态
- 获取任务统计

**API端点：**
```
GET    /api/v1/todos              # 获取列表（支持?status=pending&skip=0&limit=20）
POST   /api/v1/todos              # 创建
GET    /api/v1/todos/:id          # 获取单个
PUT    /api/v1/todos/:id          # 完整更新
PATCH  /api/v1/todos/:id          # 部分更新
DELETE /api/v1/todos/:id          # 删除
GET    /api/v1/todos/stats        # 统计
前端实现：

useTodos 自定义Hook（业务逻辑封装）
TodoList 组件（列表展示）
TodoItem 组件（单项展示）
TodoForm 组件（创建/编辑表单）
TodoFilter 组件（过滤和搜索）

Todo 数据结构：
typescript{
  id: number
  user_id: number
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  category_id?: number
  category?: { id: number, name: string }
  due_date?: datetime
  created_at: datetime
  updated_at?: datetime
}
```

---

### 3. 分类管理模块
**功能：**
- 创建分类
- 获取用户的所有分类
- 更新分类
- 删除分类

**API端点：**
```
GET    /api/v1/categories
POST   /api/v1/categories
GET    /api/v1/categories/:id
PUT    /api/v1/categories/:id
DELETE /api/v1/categories/:id

数据库设计
表结构
users 表：
sqlCREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
categories 表：
sqlCREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
todos 表：
sqlCREATE TABLE todos (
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
tags 表（多对多关系）：
sqlCREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE todo_tags (
  todo_id INTEGER NOT NULL REFERENCES todos(id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (todo_id, tag_id)
);
```

### 关系设计
- **User -> Todos**: 一对多（一个用户有多个任务）
- **User -> Categories**: 一对多（一个用户有多个分类）
- **Category -> Todos**: 一对多（一个分类有多个任务）
- **Todos <-> Tags**: 多对多（通过 todo_tags 中间表）

---

## 项目结构

### 后端结构（FastAPI）
```
backend-python/
├── app/
│   ├── main.py                    # 应用入口
│   ├── api/
│   │   ├── deps.py                # 依赖注入（JWT验证）
│   │   └── v1/
│   │       ├── api.py             # 路由聚合
│   │       └── endpoints/
│   │           ├── auth.py        # 认证端点
│   │           ├── todos.py       # Todo端点
│   │           └── categories.py  # 分类端点
│   ├── core/
│   │   ├── config.py              # 配置（环境变量）
│   │   ├── security.py            # JWT & 密码加密
│   │   └── database.py            # 数据库连接
│   ├── models/
│   │   ├── user.py                # User ORM模型
│   │   ├── todo.py                # Todo ORM模型
│   │   └── category.py            # Category ORM模型
│   ├── schemas/
│   │   ├── user.py                # User Pydantic schemas
│   │   ├── todo.py                # Todo Pydantic schemas
│   │   ├── category.py            # Category Pydantic schemas
│   │   └── token.py               # Token schemas
│   ├── crud/
│   │   ├── crud_user.py           # User CRUD操作
│   │   ├── crud_todo.py           # Todo CRUD操作（含N+1问题）
│   │   └── crud_category.py       # Category CRUD操作
│   └── middleware/
│       ├── cors.py                # CORS配置
│       └── error_handler.py       # 全局错误处理
├── requirements.txt
├── .env
└── README.md
```

### 前端结构（React + Vite）
```
frontend-react/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── LoginForm.jsx      # 登录表单
│   │   │   ├── RegisterForm.jsx   # 注册表单
│   │   │   ├── AuthForm.css
│   │   │   └── ProtectedRoute.jsx # 路由守卫
│   │   ├── Todo/
│   │   │   ├── TodoList.jsx       # Todo列表容器
│   │   │   ├── TodoItem.jsx       # Todo单项
│   │   │   ├── TodoForm.jsx       # 创建/编辑表单
│   │   │   ├── TodoFilter.jsx     # 过滤器
│   │   │   └── *.css
│   │   ├── Layout/
│   │   │   ├── Header.jsx         # 导航栏
│   │   │   ├── MainLayout.jsx     # 主布局
│   │   │   └── *.css
│   │   └── common/
│   │       ├── Button.jsx         # 按钮组件
│   │       ├── Input.jsx          # 输入框组件
│   │       ├── Loading.jsx        # 加载指示器
│   │       └── *.css
│   ├── hooks/
│   │   ├── useAuth.js             # 认证Hook（从Context导出）
│   │   ├── useTodos.js            # Todo业务逻辑Hook
│   │   └── useDebounce.js         # 防抖Hook
│   ├── context/
│   │   └── AuthContext.jsx        # 认证状态管理
│   ├── services/
│   │   ├── api.js                 # API客户端封装
│   │   ├── authService.js         # 认证服务
│   │   └── todoService.js         # Todo服务
│   ├── utils/
│   │   ├── constants.js           # 常量定义
│   │   └── validators.js          # 验证函数
│   ├── styles/
│   │   ├── global.css             # 全局样式
│   │   └── variables.css          # CSS变量
│   ├── pages/
│   │   ├── Home.jsx               # 首页
│   │   ├── Login.jsx              # 登录页
│   │   ├── Register.jsx           # 注册页
│   │   └── Dashboard.jsx          # Dashboard
│   ├── App.jsx                    # 根组件
│   ├── main.jsx                   # 入口文件
│   └── router.jsx                 # 路由配置
├── .env
├── package.json
└── vite.config.js

核心知识点覆盖
前端知识点
React Hooks：

✅ useState - 状态管理（表单、UI状态）
✅ useEffect - 副作用处理（数据获取、订阅）
✅ useContext - Context消费
✅ useCallback - 函数缓存（性能优化）
✅ useMemo - 值缓存（未使用，留作优化点）
✅ 自定义Hooks - useAuth, useTodos, useDebounce

Context API：

✅ createContext - 创建上下文
✅ Provider - 提供者组件
✅ useContext - 消费上下文
✅ 应用场景：全局认证状态

组件通信：

✅ Props 传递（父→子）
✅ 回调函数（子→父）
✅ Context（跨层级）

表单处理：

✅ 受控组件（value + onChange）
✅ 非受控组件（ref，未使用）
✅ 表单验证
✅ 多字段表单管理

事件处理：

✅ onClick, onChange, onSubmit
✅ 事件对象 e
✅ 阻止默认行为 e.preventDefault()
✅ 事件冒泡 e.stopPropagation()

闭包：

✅ 事件处理器中的闭包
✅ useEffect 中的闭包
✅ 回调函数中的闭包

异步操作：

✅ async/await
✅ Promise
✅ try-catch 错误处理
✅ 异步状态管理（loading, error）

CSS知识：

✅ 盒模型（box-sizing: border-box）
✅ Flexbox 布局
✅ Grid 布局
✅ CSS变量（自定义属性）
✅ 响应式设计（媒体查询）
✅ 过渡和动画

性能优化：

✅ 防抖（useDebounce）
🔴 节流（未实现，留作优化点）
🔴 React.memo（未使用，留作优化点）
🔴 懒加载/代码分割（未实现）
🔴 虚拟化长列表（未实现）


后端知识点
RESTful API：

✅ 资源命名（名词复数：/todos）
✅ HTTP方法语义（GET, POST, PUT, PATCH, DELETE）
✅ 状态码使用（200, 201, 400, 401, 404, 500）
✅ 统一响应格式

JWT认证：

✅ Token生成（create_access_token）
✅ Token验证（中间件）
✅ Payload设计（sub: user_id, exp: 过期时间）
✅ Bearer Token传递

密码安全：

✅ bcrypt加密（单向哈希）
✅ 密码验证
✅ Salt自动生成

CORS：

✅ 跨域配置
✅ 预检请求处理
✅ 允许凭证携带

中间件：

✅ 认证中间件（get_current_user）
✅ 错误处理中间件
✅ CORS中间件

数据库操作：

✅ ORM模型定义（SQLAlchemy）
✅ CRUD操作
✅ 关系查询（外键、JOIN）
✅ 事务处理
🔴 N+1问题（故意保留）
🔴 无索引（故意保留）

依赖注入：

✅ FastAPI Depends()
✅ 数据库会话管理
✅ 认证依赖

输入验证：

✅ Pydantic模型验证
✅ 自动类型转换
✅ 错误信息生成

异步处理：

✅ async/await（FastAPI原生支持）
✅ 异步数据库操作


安全知识点
XSS防护：

✅ 前端输入转义（escapeHtml）
✅ Pydantic自动验证

SQL注入防护：

✅ ORM参数化查询（SQLAlchemy）
✅ 永不拼接SQL字符串

CSRF防护：

🔴 未实现（留作优化点）
可添加：CSRF token验证

密码存储：

✅ bcrypt加密
✅ 永不明文存储

认证安全：

✅ JWT签名验证
✅ Token过期时间
✅ 401错误处理


故意保留的性能问题（优化学习点）
1. N+1查询问题 ⚠️
位置： backend-python/app/crud/crud_todo.py
问题：
python# ❌ N+1问题版本
def get_multi_with_n_plus_1(db, user_id, skip=0, limit=100):
    # 第1次查询：获取所有todos
    todos = db.query(Todo).filter(Todo.user_id == user_id).all()
    
    # 对每个todo，访问category会触发额外查询（N次）
    for todo in todos:
        _ = todo.category  # 触发查询！
    
    return todos
影响： 10个todo需要11次数据库查询
优化方案：
python# ✅ 优化版本
def get_multi(db, user_id, skip=0, limit=100):
    return db.query(Todo).options(
        joinedload(Todo.category)  # 预加载，只需1次查询
    ).filter(Todo.user_id == user_id).all()

2. 缺少数据库索引 🔴
位置： 数据库表设计
问题： 频繁查询的列没有索引

todos.user_id - 每次获取用户任务都查询
todos.status - 按状态过滤
todos.category_id - 关联查询

影响： 数据量大时查询变慢（全表扫描）
优化方案：
sqlCREATE INDEX idx_todos_user_id ON todos(user_id);
CREATE INDEX idx_todos_status ON todos(status);
CREATE INDEX idx_todos_category_id ON todos(category_id);
CREATE INDEX idx_categories_user_id ON categories(user_id);

3. 无缓存机制 🔴
位置： 全局
问题：

每次请求都查数据库
用户信息频繁查询
分类列表很少变化但每次都查

优化方案：

添加 Redis 缓存
缓存用户信息（5分钟）
缓存分类列表（10分钟）
设置失效策略


4. 前端无性能优化 🔴
位置： 前端组件
问题：

无 React.memo（组件重复渲染）
无 useMemo（重复计算）
回调函数未用 useCallback（子组件重渲染）
无虚拟滚动（长列表性能差）

优化方案：
javascript// 1. 使用 React.memo
const TodoItem = React.memo(({ todo, onEdit, onDelete }) => {
  // ...
});

// 2. 使用 useMemo
const filteredTodos = useMemo(() => {
  return todos.filter(todo => todo.status === filter);
}, [todos, filter]);

// 3. 使用 useCallback
const handleDelete = useCallback((id) => {
  deleteTodo(id);
}, [deleteTodo]);

// 4. 虚拟滚动（react-window）
import { FixedSizeList } from 'react-window';

5. 无分页 🔴
位置： Todo列表
问题： 一次返回所有数据
优化方案：
python# 后端添加分页
@router.get("/todos")
def get_todos(
    skip: int = 0,
    limit: int = 20,  # 每页20条
    db: Session = Depends(get_db)
):
    todos = crud_todo.get_multi(db, skip=skip, limit=limit)
    total = db.query(Todo).count()
    
    return {
        "items": todos,
        "total": total,
        "page": skip // limit + 1,
        "pages": (total + limit - 1) // limit
    }

6. 无请求限流 🔴
位置： API端点
问题： 容易被恶意请求攻击
优化方案：
pythonfrom slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@router.post("/auth/login")
@limiter.limit("5/minute")  # 每分钟最多5次
async def login(...):
    ...

环境配置
后端环境变量（.env）
bash# 数据库
DATABASE_URL=postgresql://todo_user:todo_password@localhost:5432/todo_app

# JWT
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# CORS
FRONTEND_URL=http://localhost:5173
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# 应用
PROJECT_NAME=Todo API
VERSION=1.0.0
API_V1_PREFIX=/api/v1
前端环境变量（.env）
bashVITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=Todo App

启动命令
使用统一启动脚本（推荐）
bash# 在项目根目录
./start.sh

# 选择：10) 全栈启动: React + FastAPI
手动启动
1. 启动数据库：
bashdocker-compose up -d postgres
2. 启动后端：
bashcd backend-python
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
3. 启动前端：
bashcd frontend-react
pnpm install
pnpm run dev
访问：

前端：http://localhost:5173
后端API文档：http://localhost:8000/docs
数据库：localhost:5432


API端点总览
认证（/api/v1/auth）
方法端点描述认证POST/register用户注册❌POST/login用户登录❌GET/me获取当前用户✅POST/change-password修改密码✅POST/logout登出✅
Todo（/api/v1/todos）
方法端点描述认证GET/获取任务列表✅POST/创建任务✅GET/stats获取统计✅GET/:id获取单个任务✅PUT/:id完整更新✅PATCH/:id部分更新✅DELETE/:id删除任务✅
分类（/api/v1/categories）
方法端点描述认证GET/获取分类列表✅POST/创建分类✅GET/:id获取单个分类✅PUT/:id更新分类✅DELETE/:id删除分类✅

测试数据示例
注册请求
jsonPOST /api/v1/auth/register
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepass123"
}
登录请求
jsonPOST /api/v1/auth/login
{
  "email": "john@example.com",
  "password": "securepass123"
}

# 响应
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
创建Todo请求
jsonPOST /api/v1/todos
Authorization: Bearer {token}

{
  "title": "Complete project documentation",
  "description": "Write comprehensive docs for the todo app",
  "status": "in_progress",
  "priority": "high",
  "category_id": 1,
  "due_date": "2024-12-31T23:59:59"
}

学习路径建议
阶段1：基础功能（已完成）

✅ 用户认证系统
✅ Todo CRUD
✅ 分类管理
✅ 前后端联调

阶段2：性能优化

解决N+1问题（对比性能差异）
添加数据库索引
实现Redis缓存
前端性能优化（React.memo, useMemo）
实现分页

阶段3：功能增强

标签系统完整实现
搜索功能（全文搜索）
任务排序
批量操作
导出功能

阶段4：多后端实现

Node.js + Express版本
Go + Gin版本
Java + Spring Boot版本
性能对比测试

阶段5：部署上线

Docker容器化
Nginx反向代理
HTTPS配置
CI/CD流程


常见问题排查
1. CORS错误
症状： 前端请求被阻止，控制台显示CORS错误
解决：
python# backend-python/app/middleware/cors.py
# 确保 ALLOWED_ORIGINS 包含前端地址
ALLOWED_ORIGINS = ["http://localhost:5173"]
2. JWT Token无效
症状： 401 Unauthorized
检查：

Token是否正确传递（Authorization: Bearer {token}）
Token是否过期
JWT_SECRET是否一致

3. 数据库连接失败
症状： 后端启动报错
检查：
bash# 确保PostgreSQL运行
docker ps | grep postgres

# 测试连接
psql -U todo_user -d todo_app -h localhost
```

### 4. 前端白屏
**检查：**
- 浏览器控制台错误
- 后端是否启动
- API地址是否正确（.env配置）

---

## 使用此文档开启新对话的模板

### 模板1：询问特定技术细节
```
我正在做一个全栈Todo应用项目，技术栈是 React + FastAPI + PostgreSQL。

项目背景：
[粘贴上面的"项目概述"部分]

我想深入了解【具体主题，例如：JWT认证流程 / N+1问题优化 / React Hooks最佳实践】

请详细解释：
1. 原理和工作机制
2. 在我的项目中的具体实现
3. 常见陷阱和最佳实践
4. 优化建议

相关代码位置：【具体文件路径】
```

### 模板2：解决bug或问题
```
我在全栈Todo项目中遇到了问题。

技术栈：React + FastAPI + PostgreSQL
问题描述：【具体问题】
错误信息：【错误堆栈】
相关代码：【粘贴代码片段】

项目结构：
[粘贴"项目结构"部分]

请帮我：
1. 分析问题原因
2. 提供解决方案
3. 给出最佳实践建议
```

### 模板3：实现新功能
```
我的全栈Todo项目（React + FastAPI + PostgreSQL）需要添加新功能。

现有功能：
- 用户认证（JWT）
- Todo CRUD
- 分类管理

新功能需求：【具体描述】

请提供：
1. 数据库设计（如需要）
2. 后端API实现
3. 前端组件实现
4. 测试建议

项目结构参考：
[粘贴相关结构部分]
```

### 模板4：对比多后端实现
```
我完成了 React + FastAPI 版本的Todo应用，现在想用【Go/Java/Node.js】重写后端。

现有FastAPI实现概览：
[粘贴"后端结构"和"核心知识点"部分]

请提供【目标语言】版本的：
1. 项目结构设计
2. JWT认证实现
3. Todo CRUD实现
4. 与FastAPI版本的对比分析

功能要求保持一致：
- 相同的API端点
- 相同的数据库Schema
- 相同的认证机制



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
PORT=8000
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