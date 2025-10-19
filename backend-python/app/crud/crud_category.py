from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.category import Category
from app.schemas.category import CategoryCreate, CategoryUpdate


class CRUDCategory:
    """Category CRUD 操作类"""
    
    def get(self, db: Session, category_id: int, user_id: int) -> Optional[Category]:
        """
        获取单个分类
        
        知识点：多条件查询，确保分类属于当前用户
        """
        return db.query(Category).filter(
            Category.id == category_id,
            Category.user_id == user_id
        ).first()
    
    def get_multi(self, db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Category]:
        """
        获取用户的所有分类
        
        知识点：
        - 分页查询（offset & limit）
        - 按创建时间排序
        """
        return db.query(Category).filter(
            Category.user_id == user_id
        ).order_by(Category.created_at.desc()).offset(skip).limit(limit).all()
    
    def create(self, db: Session, category_in: CategoryCreate, user_id: int) -> Category:
        """
        创建分类
        
        知识点：关联用户ID
        """
        db_category = Category(
            name=category_in.name,
            user_id=user_id
        )
        db.add(db_category)
        db.commit()
        db.refresh(db_category)
        return db_category
    
    def update(self, db: Session, category_id: int, user_id: int, category_in: CategoryUpdate) -> Optional[Category]:
        """更新分类"""
        db_category = self.get(db, category_id, user_id)
        if not db_category:
            return None
        
        update_data = category_in.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_category, field, value)
        
        db.commit()
        db.refresh(db_category)
        return db_category
    
    def delete(self, db: Session, category_id: int, user_id: int) -> bool:
        """
        删除分类
        
        知识点：
        - 删除操作
        - 返回布尔值表示成功/失败
        """
        db_category = self.get(db, category_id, user_id)
        if not db_category:
            return False
        
        db.delete(db_category)
        db.commit()
        return True


crud_category = CRUDCategory()