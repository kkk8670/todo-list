from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings


def setup_cors(app):
    """
    配置 CORS 中间件
    
    知识点：CORS（跨域资源共享）
    - 浏览器安全机制，阻止跨域请求
    - 需要服务器明确允许
    - 预检请求（OPTIONS）
    
    配置说明：
    - allow_origins: 允许的源（前端URL）
    - allow_credentials: 允许携带 Cookie/认证信息
    - allow_methods: 允许的HTTP方法
    - allow_headers: 允许的HTTP头
    """
    origins = settings.get_allowed_origins()
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,  # 允许的前端地址
        allow_credentials=True,                   # 允许携带认证信息
        allow_methods=["*"],                      # 允许所有HTTP方法
        allow_headers=["*"],                      # 允许所有HTTP头
    )
    
    print(f"✅ CORS configured for origins: {origins}")


'''
**CORS 工作原理：**

前端 (localhost:5173) -> 请求 -> 后端 (localhost:8000)
                          ↓
                    浏览器检查 CORS
                          ↓
            后端返回 Access-Control-Allow-Origin
                          ↓
                  浏览器允许/拒绝请求
'''


               