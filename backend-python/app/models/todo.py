from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, CheckConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base


class Todo(Base):
    """
    任务模型
    
    知识点：
    - 外键约束
    - CHECK 约束（限制字段值）
    - 多对多关系（通过中间表）
    """
    __tablename__ = "todos"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text)
    
    # 知识点：CHECK 约束
    status = Column(
        String(20), 
        default='pending',
        nullable=False
    )
    __table_args__ = (
        CheckConstraint(
            "status IN ('pending', 'in_progress', 'completed')",
            name='check_status'
        ),
        CheckConstraint(
            "priority IN ('low', 'medium', 'high')",
            name='check_priority'
        ),
    )
    
    priority = Column(String(20), default='medium')
    category_id = Column(Integer, ForeignKey("categories.id", ondelete="SET NULL"))
    due_date = Column(DateTime(timezone=True))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # 关系
    user = relationship("User", back_populates="todos")
    category = relationship("Category", back_populates="todos")
    
    # 知识点：多对多关系
    tags = relationship(
        "Tag",
        secondary="todo_tags",  # 中间表
        back_populates="todos"
    )
    
    def __repr__(self):
        return f"<Todo(id={self.id}, title='{self.title}', status='{self.status}')>"


class Tag(Base):
    """标签模型"""
    __tablename__ = "tags"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # 多对多关系
    todos = relationship("Todo", secondary="todo_tags", back_populates="tags")


class TodoTag(Base):
    """
    任务标签关联表（多对多中间表）
    
    知识点：多对多关系需要中间表
    """
    __tablename__ = "todo_tags"
    
    todo_id = Column(Integer, ForeignKey("todos.id", ondelete="CASCADE"), primary_key=True)
    tag_id = Column(Integer, ForeignKey("tags.id", ondelete="CASCADE"), primary_key=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())