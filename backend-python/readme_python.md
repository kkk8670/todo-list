
```
backend-python/
├── app/
│   ├── api/
│   │   ├── v1/
│   │   │   ├── endpoints/
│   │   │   │   ├── auth.py       # 【知识点：RESTful API】
│   │   │   │   ├── todos.py
│   │   │   │   └── categories.py
│   │   │   └── api.py            # API 路由聚合
│   │   └── deps.py               # 依赖注入
│   ├── core/
│   │   ├── config.py             # 配置
│   │   ├── security.py           # 【知识点：JWT、密码加密】
│   │   └── database.py           # 【知识点：数据库连接】
│   ├── models/
│   │   ├── user.py               # SQLAlchemy models
│   │   ├── todo.py
│   │   └── category.py
│   ├── schemas/
│   │   ├── user.py               # Pydantic schemas
│   │   ├── todo.py
│   │   └── token.py
│   ├── crud/
│   │   ├── crud_user.py          # 【知识点：CRUD操作】
│   │   ├── crud_todo.py          # 【知识点：SQL查询】
│   │   └── crud_category.py
│   ├── middleware/
│   │   ├── cors.py               # 【知识点：CORS】
│   │   ├── auth.py               # 【知识点：JWT验证】
│   │   └── error_handler.py
│   ├── utils/
│   │   ├── validators.py         # 【知识点：输入验证】
│   │   └── logger.py
│   └── main.py                   # 应用入口
├── alembic/                      # 数据库迁移工具
│   ├── versions/
│   └── env.py
├── tests/
│   ├── api/
│   └── crud/
├── requirements.txt
├── .env
└── README.md
```