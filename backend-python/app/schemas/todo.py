from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from enum import Enum


class TodoStatus(str, Enum):
    """
    任务状态枚举
    
    知识点：使用 Enum 限制字段值
    """
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class TodoPriority(str, Enum):
    """任务优先级枚举"""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class TodoBase(BaseModel):
    """Todo 基础模型"""
    title: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = None
    status: TodoStatus = TodoStatus.PENDING
    priority: TodoPriority = TodoPriority.MEDIUM
    category_id: Optional[int] = None
    due_date: Optional[datetime] = None


class TodoCreate(TodoBase):
    """
    创建任务请求模型
    
    知识点：继承所有基础字段
    """
    pass


class TodoUpdate(BaseModel):
    """
    更新任务请求模型
    
    知识点：所有字段都是可选的（PATCH 操作）
    """
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    status: Optional[TodoStatus] = None
    priority: Optional[TodoPriority] = None
    category_id: Optional[int] = None
    due_date: Optional[datetime] = None


# 嵌套的 Category 信息（用于 Todo 响应中显示分类）
class CategoryInTodo(BaseModel):
    """
    Todo中的分类信息
    
    知识点：嵌套模型，避免返回完整的 Category 对象
    """
    id: int
    name: str
    
    model_config = ConfigDict(from_attributes=True)


class TodoInDB(TodoBase):
    """数据库中的任务模型"""
    id: int
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


class TodoResponse(TodoInDB):
    """
    任务响应模型
    
    知识点：
    - 包含关联的分类信息
    - 嵌套模型
    """
    category: Optional[CategoryInTodo] = None
    
    model_config = ConfigDict(from_attributes=True)


class TodoListResponse(BaseModel):
    """
    任务列表响应
    
    知识点：包装列表响应，便于扩展（如添加分页信息）
    """
    todos: List[TodoResponse]
    total: int


class TodoStats(BaseModel):
    """
    任务统计响应
    
    知识点：聚合数据的响应模型
    """
    total: int
    pending: int
    in_progress: int
    completed: int