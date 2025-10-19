from sqlalchemy.orm import Session
from typing import Optional
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate
from app.core.security import get_password_hash, verify_password


class CRUDUser:
    """
    User CRUD 操作类
    
    知识点：封装所有用户相关的数据库操作
    """
    
    def get(self, db: Session, user_id: int) -> Optional[User]:
        """
        根据ID获取用户
        
        知识点：SQLAlchemy query 操作
        """
        return db.query(User).filter(User.id == user_id).first()
    
    def get_by_email(self, db: Session, email: str) -> Optional[User]:
        """
        根据邮箱获取用户
        
        知识点：
        - 使用 filter 进行条件查询
        - first() 返回第一个结果或 None
        """
        return db.query(User).filter(User.email == email).first()
    
    def get_by_username(self, db: Session, username: str) -> Optional[User]:
        """根据用户名获取用户"""
        return db.query(User).filter(User.username == username).first()
    
    def create(self, db: Session, user_in: UserCreate) -> User:
        """
        创建新用户
        
        知识点：
        - 密码加密存储
        - ORM 对象创建和持久化
        - 事务提交
        """
        # 创建 User 对象
        db_user = User(
            username=user_in.username,
            email=user_in.email,
            password_hash=get_password_hash(user_in.password)  # 加密密码
        )
        
        # 添加到会话
        db.add(db_user)
        
        # 提交事务
        db.commit()
        
        # 刷新对象，获取数据库生成的字段（如 id, created_at）
        db.refresh(db_user)
        
        return db_user
    
    def update(self, db: Session, user_id: int, user_in: UserUpdate) -> Optional[User]:
        """
        更新用户信息
        
        知识点：
        - 部分更新（只更新提供的字段）
        - exclude_unset=True 只包含显式设置的字段
        """
        db_user = self.get(db, user_id)
        if not db_user:
            return None
        
        # 获取要更新的字段（排除未设置的字段）
        update_data = user_in.model_dump(exclude_unset=True)
        
        # 更新字段
        for field, value in update_data.items():
            setattr(db_user, field, value)
        
        db.commit()
        db.refresh(db_user)
        
        return db_user
    
    def authenticate(self, db: Session, email: str, password: str) -> Optional[User]:
        """
        验证用户登录
        
        知识点：
        - 查询用户
        - 密码验证
        - 返回用户对象或 None
        """
        user = self.get_by_email(db, email)
        if not user:
            return None
        
        if not verify_password(password, user.password_hash):
            return None
        
        return user
    
    def change_password(self, db: Session, user_id: int, old_password: str, new_password: str) -> bool:
        """
        修改密码
        
        知识点：验证旧密码，更新新密码
        """
        user = self.get(db, user_id)
        if not user:
            return False
        
        # 验证旧密码
        if not verify_password(old_password, user.password_hash):
            return False
        
        # 更新密码
        user.password_hash = get_password_hash(new_password)
        db.commit()
        
        return True


# 创建全局实例
crud_user = CRUDUser()