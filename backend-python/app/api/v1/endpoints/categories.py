from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.schemas.category import CategoryCreate, CategoryUpdate, CategoryResponse
from app.crud.crud_category import crud_category
from app.api.deps import get_current_active_user
from app.models.user import User

router = APIRouter()


@router.get("/", response_model=List[CategoryResponse])
def get_categories(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    获取当前用户的所有分类
    
    知识点：
    - GET 请求获取资源列表
    - 查询参数分页（skip & limit）
    - 只返回当前用户的数据
    
    查询参数示例：
    GET /api/v1/categories?skip=0&limit=20
    """
    categories = crud_category.get_multi(
        db,
        user_id=current_user.id,
        skip=skip,
        limit=limit
    )
    return categories


@router.post("/", response_model=CategoryResponse, status_code=status.HTTP_201_CREATED)
def create_category(
    category_in: CategoryCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    创建新分类
    
    知识点：
    - POST 创建资源
    - 返回 201 Created
    - 自动关联到当前用户
    """
    category = crud_category.create(
        db,
        category_in=category_in,
        user_id=current_user.id
    )
    return category


@router.get("/{category_id}", response_model=CategoryResponse)
def get_category(
    category_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    获取单个分类
    
    知识点：
    - 路径参数 {category_id}
    - 验证资源属于当前用户
    - 404 如果不存在
    
    路径示例：
    GET /api/v1/categories/123
    """
    category = crud_category.get(db, category_id=category_id, user_id=current_user.id)
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    return category


@router.put("/{category_id}", response_model=CategoryResponse)
def update_category(
    category_id: int,
    category_in: CategoryUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    更新分类
    
    知识点：
    - PUT 请求完整更新资源
    - 验证所有权
    """
    category = crud_category.update(
        db,
        category_id=category_id,
        user_id=current_user.id,
        category_in=category_in
    )
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    return category


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(
    category_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    删除分类
    
    知识点：
    - DELETE 请求删除资源
    - 返回 204 No Content（成功但无响应体）
    - 级联删除相关的 todos（category_id 会被设为 NULL）
    """
    success = crud_category.delete(db, category_id=category_id, user_id=current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    return None  # 204 不返回内容