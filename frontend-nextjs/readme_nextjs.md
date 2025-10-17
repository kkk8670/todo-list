## structure
 
```
frontend-nextjs/
├── app/
│   ├── (auth)/              # 路由组 - 认证相关
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   ├── (dashboard)/         # 路由组 - 需要认证
│   │   ├── layout.tsx       # 【知识点：布局嵌套】
│   │   ├── page.tsx         # Dashboard 首页
│   │   ├── todos/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── loading.tsx  # 【知识点：加载状态】
│   │   └── profile/
│   │       └── page.tsx
│   ├── api/                 # API Routes（如果不用独立后端）
│   │   ├── auth/
│   │   │   └── route.ts
│   │   └── todos/
│   │       └── route.ts
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   ├── error.tsx            # 【知识点：错误处理】
│   ├── loading.tsx
│   └── not-found.tsx
├── components/
│   ├── auth/
│   │   ├── login-form.tsx
│   │   └── auth-provider.tsx
│   ├── todos/
│   │   ├── todo-list.tsx
│   │   ├── todo-item.tsx
│   │   └── todo-form.tsx
│   └── ui/                  # Shadcn UI components
│       ├── button.tsx
│       ├── input.tsx
│       └── card.tsx
├── lib/
│   ├── actions/             # Server Actions
│   │   ├── auth-actions.ts  # 【知识点：服务端操作】
│   │   └── todo-actions.ts
│   ├── api/                 # API 客户端
│   │   └── client.ts
│   ├── hooks/
│   │   └── use-toast.ts
│   └── utils.ts
├── types/
│   └── index.ts
├── middleware.ts            # 【知识点：中间件、认证】
├── next.config.js
├── package.json
└── .env.local
```