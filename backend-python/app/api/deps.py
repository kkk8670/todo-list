from typing import Generator, Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import decode_access_token
from app.crud.crud_user import crud_user
from app.models.user import User

# HTTP Bearer Token 认证方案
# 知识点：FastAPI 自动从 Authorization header 提取 token
security = HTTPBearer()


def get_current_user(
    db: Session = Depends(get_db),
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> User:
    """
    获取当前登录用户
    
    知识点：
    - 依赖注入链：security -> decode_token -> get_user
    - HTTPBearer 自动提取 "Bearer {token}"
    - 验证失败抛出 401 异常
    
    Args:
        db: 数据库会话（通过依赖注入）
        credentials: HTTP认证凭证（通过依赖注入）
    
    Returns:
        User: 当前用户对象
    
    Raises:
        HTTPException: 401 如果 token 无效或用户不存在
    """
    # 获取 token
    token = credentials.credentials
    
    # 解码 token
    payload = decode_access_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 从 payload 获取 user_id
    user_id: Optional[int] = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 查询用户
    user = crud_user.get(db, user_id=user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user


def get_current_active_user(
    current_user: User = Depends(get_current_user)
) -> User:
    """
    获取当前活跃用户
    
    知识点：依赖链
    - 先调用 get_current_user
    - 可以在这里添加额外检查（如用户是否被禁用）
    
    未来可扩展：
    - 检查用户是否被封禁
    - 检查用户权限
    """
    # 这里可以添加额外的用户状态检查
    # if not current_user.is_active:
    #     raise HTTPException(status_code=400, detail="Inactive user")
    
    return current_user