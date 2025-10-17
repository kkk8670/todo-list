
```
backend-go/
├── cmd/
│   └── server/
│       └── main.go               # 应用入口
├── internal/
│   ├── config/
│   │   └── config.go             # 配置管理
│   ├── database/
│   │   ├── postgres.go           # 【知识点：数据库连接】
│   │   └── migrations/
│   ├── middleware/
│   │   ├── auth.go               # 【知识点：JWT认证】
│   │   ├── cors.go               # 【知识点：CORS】
│   │   ├── error_handler.go
│   │   └── rate_limit.go
│   ├── models/
│   │   ├── user.go
│   │   ├── todo.go
│   │   └── category.go
│   ├── repository/
│   │   ├── user_repo.go          # 【知识点：SQL查询】
│   │   ├── todo_repo.go          # 【知识点：N+1问题】
│   │   └── category_repo.go
│   ├── service/
│   │   ├── auth_service.go       # 【知识点：JWT生成】
│   │   ├── todo_service.go
│   │   └── cache_service.go
│   ├── handler/
│   │   ├── auth_handler.go       # 【知识点：RESTful API】
│   │   ├── todo_handler.go
│   │   └── category_handler.go
│   ├── dto/
│   │   ├── auth_dto.go
│   │   └── todo_dto.go
│   └── utils/
│       ├── jwt.go
│       ├── password.go           # 【知识点：bcrypt】
│       ├── validator.go          # 【知识点：输入验证】
│       └── response.go
├── pkg/
│   └── logger/
│       └── logger.go
├── migrations/
│   └── 001_initial_schema.sql
├── go.mod
├── go.sum
├── .env
└── README.md
```