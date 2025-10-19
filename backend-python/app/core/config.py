from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """
    应用配置类
    知识点：使用 Pydantic Settings 管理环境变量
    """
    # 项目信息
    PROJECT_NAME: str = "Todo API"
    VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"
    
    # 数据库配置
    DATABASE_URL: str
    
    # JWT配置
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24小时
    
    # CORS配置
    FRONTEND_URL: str
    ALLOWED_ORIGINS: str = "http://localhost:5173"
    
    class Config:
        env_file = ".env"
        case_sensitive = True
    
    def get_allowed_origins(self) -> List[str]:
        """
        将逗号分隔的字符串转换为列表
        """
        return [
            origin.strip()
            for origin in self.ALLOWED_ORIGINS.split(",")
            if origin.strip()
        ]


# 创建全局配置实例
settings = Settings()  