from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta

from app.core.database import get_db
from app.core.security import create_access_token
from app.core.config import settings
from app.schemas.user import UserCreate, UserLogin, UserResponse, UserChangePassword
from app.schemas.token import Token
from app.crud.crud_user import crud_user
from app.api.deps import get_current_active_user
from app.models.user import User

# 创建路由器
# 知识点：APIRouter 用于组织路由
router = APIRouter()


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(
    user_in: UserCreate,
    db: Session = Depends(get_db)
):
    """
    用户注册
    
    知识点：
    - POST 请求创建资源
    - 返回 201 Created 状态码
    - response_model 自动验证和序列化响应
    - 输入验证（Pydantic）
    - 密码加密存储
    
    请求体示例：
    {
        "username": "john_doe",
        "email": "john@example.com",
        "password": "securepassword123"
    }
    """
    # 检查邮箱是否已存在
    if crud_user.get_by_email(db, email=user_in.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # 检查用户名是否已存在
    if crud_user.get_by_username(db, username=user_in.username):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already taken"
        )
    
    # 创建用户
    user = crud_user.create(db, user_in=user_in)
    
    return user


@router.post("/login", response_model=Token)
def login(
    user_credentials: UserLogin,
    db: Session = Depends(get_db)
):
    """
    用户登录
    
    知识点：
    - 验证用户凭证
    - 生成 JWT Token
    - 返回 token 给前端
    
    请求体示例：
    {
        "email": "john@example.com",
        "password": "securepassword123"
    }
    
    响应示例：
    {
        "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "token_type": "bearer"
    }
    """
    # 验证用户
    user = crud_user.authenticate(
        db,
        email=user_credentials.email,
        password=user_credentials.password
    )
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 创建 access token
    # 知识点：JWT payload 中存储 user_id (sub: subject)
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": str(user.id)},
        expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


@router.get("/me", response_model=UserResponse)
def get_current_user_info(
    current_user: User = Depends(get_current_active_user)
):
    """
    获取当前登录用户信息
    
    知识点：
    - 需要认证（Depends(get_current_active_user)）
    - 从 JWT token 中获取用户信息
    - 依赖注入自动处理认证
    
    请求头示例：
    Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
    """
    return current_user


@router.post("/change-password")
def change_password(
    password_data: UserChangePassword,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    修改密码
    
    知识点：
    - 需要认证
    - 验证旧密码
    - 更新新密码
    
    请求体示例：
    {
        "old_password": "oldpassword123",
        "new_password": "newsecurepassword456"
    }
    """
    success = crud_user.change_password(
        db,
        user_id=current_user.id,
        old_password=password_data.old_password,
        new_password=password_data.new_password
    )
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect password"
        )
    
    return {"message": "Password changed successfully"}


@router.post("/logout")
def logout(current_user: User = Depends(get_current_active_user)):
    """
    登出
    
    知识点：
    - JWT 是无状态的，服务器不存储 token
    - 真正的"登出"需要前端删除 token
    - 这个端点主要是为了符合 RESTful 规范
    
    未来优化：
    - 可以维护一个 token 黑名单（使用 Redis）
    - 将 token 加入黑名单，使其失效
    """
    # 实际上 JWT 无法真正"登出"
    # 前端应该删除存储的 token
    return {"message": "Logged out successfully"}