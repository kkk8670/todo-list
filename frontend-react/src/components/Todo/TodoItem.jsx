/**
 * Todo 项组件
 * 
 * 知识点：
 * - Props 传递数据和回调
 * - 事件处理
 * - 条件样式
 */

import React from 'react';
import { format } from 'date-fns';
import { Button } from '../common/Button';
import {
    STATUS_COLORS,
    PRIORITY_COLORS,
    STATUS_LABELS,
    PRIORITY_LABELS,
} from '../../utils/constants';
import './TodoItem.css';

export const TodoItem = ({ todo, onEdit, onDelete, onToggleStatus }) => {
    /**
     * 格式化日期
     * 
     * 知识点：使用 date-fns 库
     */
    const formatDate = (dateString) => {
        if (!dateString) return null;
        try {
            return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
        } catch (err) {
            return null;
        }
    };

    /**
     * 获取状态样式
     * 
     * 知识点：动态内联样式
     */
    const statusStyle = {
        backgroundColor: STATUS_COLORS[todo.status] + '20', // 20% 透明度
        color: STATUS_COLORS[todo.status],
    };

    const priorityStyle = {
        backgroundColor: PRIORITY_COLORS[todo.priority] + '20',
        color: PRIORITY_COLORS[todo.priority],
    };

    return (
        <div className="todo-item">
            <div className="todo-item-header">
                <div className="todo-item-title-row">
                    <h3 className="todo-item-title">{todo.title}</h3>
                    <div className="todo-item-badges">
                        {/* 状态徽章 */}
                        <span className="badge" style={statusStyle}>
                            {STATUS_LABELS[todo.status]}
                        </span>
                        {/* 优先级徽章 */}
                        <span className="badge" style={priorityStyle}>
                            {PRIORITY_LABELS[todo.priority]}
                        </span>
                    </div>
                </div>

                {/* 分类 */}
                {todo.category && (
                    <span className="todo-category">📁 {todo.category.name}</span>
                )}
            </div>

            {/* 描述 */}
            {todo.description && (
                <p className="todo-item-description">{todo.description}</p>
            )}

            {/* 截止日期 */}
            {todo.due_date && (
                <p className="todo-item-due-date">
                    ⏰ Due: {formatDate(todo.due_date)}
                </p>
            )}

            {/* 操作按钮 */}
            <div className="todo-item-actions">
                <Button
                    size="small"
                    variant="ghost"
                    onClick={() => onToggleStatus(todo)}
                >
                    {todo.status === 'completed' ? '↩️ Reopen' : '✓ Complete'}
                </Button>
                <Button
                    size="small"
                    variant="secondary"
                    onClick={() => onEdit(todo)}
                >
                    ✏️ Edit
                </Button>
                <Button
                    size="small"
                    variant="danger"
                    onClick={() => onDelete(todo.id)}
                >
                    🗑️ Delete
                </Button>
            </div>

            {/* 创建时间 */}
            <p className="todo-item-meta">
                Created: {formatDate(todo.created_at)}
            </p>
        </div>
    );
};