from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
import hashlib
from passlib.context import CryptContext
from .config import settings

# 密码加密上下文
# 知识点：使用 bcrypt 加密密码
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    验证密码: 验证时也要先SHA256处理
    
    知识点：密码验证
    - 使用 bcrypt 的 verify 方法
    - 比较明文密码和加密后的哈希值
    """
    password_hash = hashlib.sha256(plain_password.encode("utf-8")).hexdigest()
    return pwd_context.verify(password_hash, hashed_password)


def get_password_hash(password: str) -> str:
    """
    加密密码: 先用SHA256处理密码，再用bcrypt加密
    
    知识点：密码加密
    - bcrypt 自动生成 salt
    - 每次加密同一个密码，结果都不同（因为 salt 不同）
    - 但验证时可以正确匹配
    """
    password_hash = hashlib.sha256(password.encode("utf-8")).hexdigest()
    return pwd_context.hash(password_hash)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    创建 JWT Access Token
    
    知识点：JWT Token 生成
    - payload：要编码的数据（通常包含用户ID）
    - exp：过期时间
    - 使用密钥签名
    
    Args:
        data: 要编码到 token 中的数据（如 {"sub": "user_id"}）
        expires_delta: 过期时间增量，不提供则使用默认值
    
    Returns:
        编码后的 JWT token 字符串
    """
    to_encode = data.copy()
    
    # 设置过期时间
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )
    
    # 添加过期时间到 payload
    to_encode.update({"exp": expire})
    
    # 编码 JWT
    encoded_jwt = jwt.encode(
        to_encode,
        settings.JWT_SECRET,
        algorithm=settings.JWT_ALGORITHM
    )
    
    return encoded_jwt


def decode_access_token(token: str) -> Optional[dict]:
    """
    解码并验证 JWT Token
    
    知识点：JWT 验证
    - 验证签名
    - 检查过期时间
    - 返回 payload 数据
    
    Args:
        token: JWT token 字符串
    
    Returns:
        解码后的 payload，如果验证失败返回 None
    """
    try:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET,
            algorithms=[settings.JWT_ALGORITHM]
        )
        return payload
    except JWTError:
        return None