from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional
from datetime import datetime


class UserBase(BaseModel):
    """
    User 基础模型
    
    知识点：模型继承，避免重复代码
    """
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr  # 自动验证邮箱格式


class UserCreate(UserBase):
    """
    创建用户请求模型
    
    知识点：
    - 继承 UserBase
    - 添加密码字段（只在创建时需要）
    - 密码长度验证
    """
    password: str = Field(..., min_length=6, max_length=100)


class UserUpdate(BaseModel):
    """
    更新用户请求模型
    
    知识点：所有字段都是可选的（部分更新）
    """
    username: Optional[str] = Field(None, min_length=3, max_length=50)
    email: Optional[EmailStr] = None


class UserChangePassword(BaseModel):
    """修改密码请求模型"""
    old_password: str
    new_password: str = Field(..., min_length=6, max_length=100)


class UserInDB(UserBase):
    """
    数据库中的用户模型
    
    知识点：
    - 包含数据库生成的字段（id, created_at等）
    - 不包含密码（安全考虑）
    """
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)  # 允许从ORM对象创建


class UserResponse(UserInDB):
    """
    用户响应模型（返回给前端）
    
    知识点：用于API响应，不包含敏感信息
    """
    pass


class UserLogin(BaseModel):
    """
    登录请求模型
    
    知识点：可以用邮箱或用户名登录
    """
    email: EmailStr
    password: str