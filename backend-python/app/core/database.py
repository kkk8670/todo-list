from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from .config import settings

# 创建数据库引擎
# 知识点：连接池配置
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,      # 连接前检查连接是否有效
    pool_size=10,            # 连接池大小
    max_overflow=20,         # 超过pool_size时最多创建的连接数
    echo=False,              # 是否打印SQL（开发时可设为True）
)

# 创建会话工厂
# 知识点：会话管理
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# 创建 Base 类，所有模型都将继承它
Base = declarative_base()


# 依赖注入函数：获取数据库会话
# 知识点：依赖注入、上下文管理
def get_db():
    """
    获取数据库会话的依赖函数
    使用 yield 确保请求结束后关闭会话
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()