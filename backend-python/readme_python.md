
```
backend-python/
├── app/
│   ├── __init__.py
│   ├── api/
│   │   ├── __init__.py
│   │   ├── deps.py                # 依赖注入
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── api.py             # API 路由聚合
│   │       └── endpoints/
│   │           ├── __init__.py
│   │           ├── auth.py        # 认证端点 # 【知识点：RESTful API】
│   │           ├── todos.py       # 任务端点
│   │           └── categories.py  # 分类端点
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py             # 配置
│   │   ├── security.py           # 【知识点：JWT、密码加密】
│   │   └── database.py           # 【知识点：数据库连接】
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py               # SQLAlchemy models
│   │   ├── todo.py
│   │   └── category.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── user.py               # Pydantic schemas
│   │   ├── todo.py
│   │   └── token.py
│   ├── crud/
│   │   ├── __init__.py
│   │   ├── crud_user.py          # 【知识点：CRUD操作】
│   │   ├── crud_todo.py          # 【知识点：SQL查询】
│   │   └── crud_category.py
│   ├── middleware/
│   │   ├── __init__.py
│   │   ├── cors.py               # 【知识点：CORS】
│   │   ├── auth.py               # 【知识点：JWT验证】
│   │   └── error_handler.py
│   ├── utils/
│   │   ├── __init__.py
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