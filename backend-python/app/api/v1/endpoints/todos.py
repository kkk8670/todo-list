from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.schemas.todo import (
    TodoCreate,
    TodoUpdate,
    TodoResponse,
    TodoListResponse,
    TodoStats,
    TodoStatus
)
from app.crud.crud_todo import crud_todo
from app.api.deps import get_current_active_user
from app.models.user import User

router = APIRouter()


@router.get("/", response_model=TodoListResponse)
def get_todos(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    status: Optional[TodoStatus] = None,
    use_n_plus_1: bool = Query(False, description="Use N+1 query version (for learning)"),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    获取任务列表
    
    知识点：
    - 查询参数验证（Query）
    - 可选过滤（status）
    - 分页（skip & limit）
    - N+1 问题演示开关
    
    查询参数示例：
    GET /api/v1/todos?skip=0&limit=20&status=pending
    GET /api/v1/todos?use_n_plus_1=true  # 查看N+1问题
    """
    # 根据参数选择查询方法
    if use_n_plus_1:
        # ⚠️ 使用有N+1问题的版本（用于学习对比）
        print("⚠️  Using N+1 query version")
        todos = crud_todo.get_multi_with_n_plus_1(
            db,
            user_id=current_user.id,
            skip=skip,
            limit=limit
        )
    elif status:
        # 按状态过滤
        todos = crud_todo.get_multi_by_status(
            db,
            user_id=current_user.id,
            status=status,
            skip=skip,
            limit=limit
        )
    else:
        # ✅ 使用优化版本（默认）
        todos = crud_todo.get_multi(
            db,
            user_id=current_user.id,
            skip=skip,
            limit=limit
        )
    
    return {
        "todos": todos,
        "total": len(todos)
    }


@router.post("/", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
def create_todo(
    todo_in: TodoCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    创建新任务
    
    知识点：
    - POST 创建资源
    - 输入验证（Pydantic）
    - 返回 201 Created
    
    请求体示例：
    {
        "title": "Complete project",
        "description": "Finish the todo app",
        "status": "pending",
        "priority": "high",
        "category_id": 1,
        "due_date": "2024-12-31T23:59:59"
    }
    """
    todo = crud_todo.create(db, todo_in=todo_in, user_id=current_user.id)
    return todo


@router.get("/stats", response_model=TodoStats)
def get_todo_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    获取任务统计信息
    
    知识点：
    - 聚合查询
    - 统计分组数据
    - 自定义响应模型
    
    响应示例：
    {
        "total": 50,
        "pending": 20,
        "in_progress": 15,
        "completed": 15
    }
    """
    stats = crud_todo.get_stats(db, user_id=current_user.id)
    return stats


@router.get("/{todo_id}", response_model=TodoResponse)
def get_todo(
    todo_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    获取单个任务详情
    
    知识点：
    - 路径参数
    - 资源所有权验证
    - 404 处理
    """
    todo = crud_todo.get(db, todo_id=todo_id, user_id=current_user.id)
    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return todo


@router.put("/{todo_id}", response_model=TodoResponse)
def update_todo(
    todo_id: int,
    todo_in: TodoUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    完整更新任务
    
    知识点：
    - PUT 请求（完整更新）
    - 部分字段更新也支持
    """
    todo = crud_todo.update(
        db,
        todo_id=todo_id,
        user_id=current_user.id,
        todo_in=todo_in
    )
    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return todo


@router.patch("/{todo_id}", response_model=TodoResponse)
def partial_update_todo(
    todo_id: int,
    todo_in: TodoUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    部分更新任务
    
    知识点：
    - PATCH 请求（部分更新）
    - 只更新提供的字段
    - 与 PUT 的语义区别
    
    请求体示例（只更新状态）：
    {
        "status": "completed"
    }
    """
    todo = crud_todo.update(
        db,
        todo_id=todo_id,
        user_id=current_user.id,
        todo_in=todo_in
    )
    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return todo


@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(
    todo_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    删除任务
    
    知识点：
    - DELETE 请求
    - 返回 204 No Content
    - 级联删除关联数据
    """
    success = crud_todo.delete(db, todo_id=todo_id, user_id=current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return None