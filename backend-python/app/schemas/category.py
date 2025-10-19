from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime


class CategoryBase(BaseModel):
    """分类基础模型"""
    name: str = Field(..., min_length=1, max_length=50)


class CategoryCreate(CategoryBase):
    """
    创建分类请求模型
    
    知识点：直接继承 CategoryBase，不需要额外字段
    """
    pass


class CategoryUpdate(BaseModel):
    """更新分类请求模型"""
    name: Optional[str] = Field(None, min_length=1, max_length=50)


class CategoryInDB(CategoryBase):
    """数据库中的分类模型"""
    id: int
    user_id: int
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)


class CategoryResponse(CategoryInDB):
    """分类响应模型"""
    pass