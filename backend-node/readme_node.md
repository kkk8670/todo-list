## structure

```
backend-node/
├── src/
│   ├── config/
│   │   ├── database.js      # 【知识点：数据库连接池】
│   │   └── env.js
│   ├── middleware/
│   │   ├── auth.js          # 【知识点：JWT认证中间件】
│   │   ├── cors.js          # 【知识点：CORS配置】
│   │   ├── errorHandler.js  # 【知识点：错误处理】
│   │   ├── validator.js     # 【知识点：输入验证】
│   │   └── rateLimit.js     # 【知识点：限流】
│   ├── routes/
│   │   ├── auth.routes.js   # 【知识点：RESTful API】
│   │   ├── todo.routes.js
│   │   ├── category.routes.js
│   │   └── index.js
│   ├── controllers/
│   │   ├── auth.controller.js    # 【知识点：业务逻辑】
│   │   ├── todo.controller.js    # 【知识点：N+1问题】
│   │   └── category.controller.js
│   ├── models/
│   │   ├── user.model.js         # 【知识点：SQL查询】
│   │   ├── todo.model.js
│   │   └── category.model.js
│   ├── services/
│   │   ├── auth.service.js       # 【知识点：JWT生成/验证】
│   │   ├── todo.service.js
│   │   └── cache.service.js      # 【优化点：Redis缓存】
│   ├── utils/
│   │   ├── jwt.js
│   │   ├── password.js           # 【知识点：bcrypt加密】
│   │   ├── validator.js          # 【知识点：XSS防护】
│   │   └── logger.js
│   ├── db/
│   │   ├── migrations/           # 数据库迁移
│   │   ├── seeds/                # 测试数据
│   │   └── schema.sql
│   └── server.js
├── tests/
│   ├── unit/
│   └── integration/
├── package.json
├── .env
├── .env.example
└── README.md
```