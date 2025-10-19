from pydantic import BaseModel
from typing import Optional


class Token(BaseModel):
    """
    Token响应模型
    
    知识点：Pydantic BaseModel
    - 自动数据验证
    - 自动生成JSON Schema
    - 类型提示
    """
    access_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    """
    Token Payload 模型
    
    用于解码 JWT 后的数据结构
    """
    sub: Optional[int] = None  # subject: user_id
    exp: Optional[int] = None  # expiration time