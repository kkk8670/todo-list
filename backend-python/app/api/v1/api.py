from fastapi import APIRouter
from app.api.v1.endpoints import auth, todos, categories

# 创建 v1 版本的主路由器
api_router = APIRouter()

# 包含各个子路由
# 知识点：模块化路由管理
api_router.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"]  # Swagger 文档分组
)

api_router.include_router(
    todos.router,
    prefix="/todos",
    tags=["Todos"]
)

api_router.include_router(
    categories.router,
    prefix="/categories",
    tags=["Categories"]
)