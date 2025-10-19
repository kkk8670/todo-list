from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, case
from typing import List, Optional
from app.models.todo import Todo
from app.schemas.todo import TodoCreate, TodoUpdate, TodoStatus


class CRUDTodo:
    """Todo CRUD 操作类"""
    
    def get(self, db: Session, todo_id: int, user_id: int) -> Optional[Todo]:
        """
        获取单个任务
        
        知识点：使用 joinedload 预加载关联数据，避免N+1问题
        """
        return db.query(Todo).options(
            joinedload(Todo.category)  # 预加载分类
        ).filter(
            Todo.id == todo_id,
            Todo.user_id == user_id
        ).first()
    
    def get_multi_with_n_plus_1(self, db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Todo]:
        """
        获取任务列表（N+1问题版本）
        
        ⚠️ 知识点：故意制造N+1问题
        - 第1次查询：获取所有 todos
        - 对每个 todo，访问 todo.category 时会触发额外的查询
        - 如果有10个todo，总共会执行11次查询
        
        这是性能问题的示例，后续会优化
        """
        todos = db.query(Todo).filter(
            Todo.user_id == user_id
        ).order_by(Todo.created_at.desc()).offset(skip).limit(limit).all()
        
        # 访问 category 会触发额外查询（N+1问题）
        for todo in todos:
            _ = todo.category  # 每次访问都会查询数据库
        
        return todos
    
    def get_multi(self, db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Todo]:
        """
        获取任务列表（优化版本）
        
        ✅ 知识点：使用 joinedload 解决N+1问题
        - 一次查询获取所有数据（使用 LEFT JOIN）
        - 不管有多少 todo，只执行一次查询
        """
        return db.query(Todo).options(
            joinedload(Todo.category)  # 预加载关联的分类
        ).filter(
            Todo.user_id == user_id
        ).order_by(Todo.created_at.desc()).offset(skip).limit(limit).all()
    
    def get_multi_by_status(
        self, 
        db: Session, 
        user_id: int, 
        status: TodoStatus, 
        skip: int = 0, 
        limit: int = 100
    ) -> List[Todo]:
        """
        根据状态获取任务列表
        
        知识点：多条件查询
        """
        return db.query(Todo).options(
            joinedload(Todo.category)
        ).filter(
            Todo.user_id == user_id,
            Todo.status == status
        ).order_by(Todo.created_at.desc()).offset(skip).limit(limit).all()
    
    def create(self, db: Session, todo_in: TodoCreate, user_id: int) -> Todo:
        """
        创建任务
        
        知识点：
        - 使用 **todo_in.model_dump() 解包字典
        - 添加 user_id
        """
        db_todo = Todo(
            **todo_in.model_dump(),
            user_id=user_id
        )
        db.add(db_todo)
        db.commit()
        db.refresh(db_todo)
        return db_todo
    
    def update(self, db: Session, todo_id: int, user_id: int, todo_in: TodoUpdate) -> Optional[Todo]:
        """更新任务"""
        db_todo = self.get(db, todo_id, user_id)
        if not db_todo:
            return None
        
        update_data = todo_in.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_todo, field, value)
        
        db.commit()
        db.refresh(db_todo)
        return db_todo
    
    def delete(self, db: Session, todo_id: int, user_id: int) -> bool:
        """删除任务"""
        db_todo = db.query(Todo).filter(
            Todo.id == todo_id,
            Todo.user_id == user_id
        ).first()
        
        if not db_todo:
            return False
        
        db.delete(db_todo)
        db.commit()
        return True
    
    def get_stats(self, db: Session, user_id: int) -> dict:
        """
        获取任务统计
        
        知识点：
        - 聚合查询
        - COUNT 函数
        - CASE WHEN 条件统计
        """
        stats = db.query(
            func.count(Todo.id).label('total'),
            func.sum(case((Todo.status == 'pending', 1), else_=0)).label('pending'),
            func.sum(case((Todo.status == 'in_progress', 1), else_=0)).label('in_progress'),
            func.sum(case((Todo.status == 'completed', 1), else_=0)).label('completed')
        ).filter(
            Todo.user_id == user_id
        ).first()
        
        return {
            'total': stats.total or 0,
            'pending': stats.pending or 0,
            'in_progress': stats.in_progress or 0,
            'completed': stats.completed or 0
        }


crud_todo = CRUDTodo()