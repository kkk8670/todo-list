from fastapi import FastAPI
from fastapi.routing import APIRoute
from sqlalchemy.exc import IntegrityError
from fastapi.exceptions import RequestValidationError

from app.core.config import settings
from app.core.database import engine, Base
from app.api.v1.api import api_router
from app.middleware.cors import setup_cors
from app.middleware.error_handler import setup_exception_handlers

# 创建数据库表
# 知识点：应用启动时创建表（生产环境应该用 Alembic 迁移）
Base.metadata.create_all(bind=engine)

# 创建 FastAPI 应用实例
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Todo App API with user authentication",
    docs_url="/docs",      # Swagger UI 地址
    redoc_url="/redoc",    # ReDoc 地址
)
 

# 配置 CORS
# 知识点：必须在路由注册前配置中间件
setup_cors(app)

# 配置异常处理器
setup_exception_handlers(app)

# 注册 API 路由
# 知识点：API 版本管理
app.include_router(api_router, prefix=settings.API_V1_PREFIX)

# 遍历所有路由，关闭自动 307 重定向
for route in app.routes:
    if isinstance(route, APIRoute):
        route.redirect_slashes = False


@app.get("/")
def root():
    """
    根路径健康检查
    
    知识点：简单的健康检查端点
    """
    return {
        "message": "Todo API is running",
        "version": settings.VERSION,
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    """
    健康检查端点
    
    知识点：用于容器编排、负载均衡器检查服务状态
    """
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    
    # 知识点：开发环境启动配置
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,        # 代码改动自动重启
        log_level="info"
    )