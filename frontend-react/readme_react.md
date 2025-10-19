## structure

```
frontend-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── Todo/
│   │   │   ├── TodoList.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   ├── TodoForm.jsx
│   │   │   └── TodoFilter.jsx
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Footer.jsx
│   │   └── common/
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       └── Loading.jsx
│   ├── hooks/
│   │   ├── useAuth.js         # 【知识点：自定义Hooks、闭包】
│   │   ├── useTodos.js        # 【知识点：useEffect、异步】
│   │   ├── useDebounce.js     # 【知识点：防抖】
│   │   └── useLocalStorage.js
│   ├── context/
│   │   ├── AuthContext.jsx    # 【知识点：Context API】
│   │   └── TodoContext.jsx    # 【知识点：组件通信】
│   ├── services/
│   │   ├── api.js             # 【知识点：API调用、异步】
│   │   ├── authService.js     # 【知识点：JWT处理】
│   │   └── todoService.js
│   ├── utils/
│   │   ├── validators.js      # 【知识点：XSS防护】
│   │   ├── errorHandler.js
│   │   └── constants.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   └── components/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── Profile.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── router.jsx
├── package.json
├── vite.config.js
└── .env
```

Vite 的环境变量必须以 VITE_ 开头
通过 import.meta.env.VITE_API_BASE_URL 访问