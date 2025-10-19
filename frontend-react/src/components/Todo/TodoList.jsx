/**
 * TodoList 主组件
 * 
 * 知识点：
 * - 自定义 Hooks 使用
 * - 复杂状态管理
 * - 模态框实现
 * - 条件渲染
 */

import React, { useState, useEffect } from 'react';
import { useTodos } from '../../hooks/useTodos';
import { todoService } from '../../services/todoService';
import { TodoItem } from './TodoItem';
import { TodoForm } from './TodoForm';
import { TodoFilter } from './TodoFilter';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';
import './TodoList.css';

export const TodoList = () => {
    // 使用自定义 Hook
    const {
        todos,
        stats,
        loading,
        error,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleTodoStatus,
        refreshTodos,
    } = useTodos();

    // 组件状态
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);
    const [categories, setCategories] = useState([]);

    // ==== update: 抖动 =====
    // const [filters, setFilters] = useState({});
    const [filters, setFilters] = useState(() => ({}));
    // ======================

    /**
     * 获取分类列表
     * 
     * 知识点：组件挂载时获取数据
     */
    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        const result = await todoService.getCategories();
        if (result.success) {
            setCategories(result.data);
        }
    };

    /**
     * 处理过滤变化
     * 
     * 知识点：
     * - 回调函数
     * - 状态更新触发重新获取
     */
    const handleFilterChange = (newFilters) => {
        // useTodos Hook 会监听 filters 变化并重新获取

        // ==== update: 抖动 =====
        // setFilters(newFilters);
        setFilters(prev => ({ ...prev, ...newFilters }));
        // ======================
    };

    /**
     * 处理创建 Todo
     */
    const handleCreateTodo = async (todoData) => {
        const result = await createTodo(todoData);
        if (result.success) {
            setShowCreateModal(false);
        }
        return result;
    };

    /**
     * 处理更新 Todo
     */
    const handleUpdateTodo = async (todoData) => {
        const result = await updateTodo(editingTodo.id, todoData);
        if (result.success) {
            setEditingTodo(null);
        }
        return result;
    };

    /**
     * 处理删除 Todo
     * 
     * 知识点：确认对话框
     */
    const handleDeleteTodo = async (id) => {
        if (window.confirm('Are you sure you want to delete this todo?')) {
            await deleteTodo(id);
        }
    };

    /**
     * 处理切换状态
     */
    const handleToggleStatus = async (todo) => {
        await toggleTodoStatus(todo.id, todo.status);
    };

    /**
     * 开始编辑
     */
    const handleEditTodo = (todo) => {
        setEditingTodo(todo);
    };

    /**
     * 取消编辑/创建
     */
    const handleCancel = () => {
        setShowCreateModal(false);
        setEditingTodo(null);
    };

    /**
     * 渲染空状态
     * 
     * 知识点：条件渲染
     */
    if (loading && todos.length === 0) {
        return <Loading fullscreen />;
    }

    return (
        <div className="todo-list-container">
            {/* 头部 */}
            <div className="todo-list-header">
                <h1 className="todo-list-title">My Todos</h1>
                <Button
                    variant="primary"
                    onClick={() => setShowCreateModal(true)}
                >
                    ➕ New Todo
                </Button>
            </div>

            {/* 过滤器 */}
            <TodoFilter
                onFilterChange={handleFilterChange}
                stats={stats}
            />

            {/* 错误提示 */}
            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            {/* Todo 列表 */}
            <div className="todo-list">
                {todos.length === 0 ? (
                    <div className="empty-state">
                        <p className="empty-state-icon">📝</p>
                        <h2 className="empty-state-title">No todos yet</h2>
                        <p className="empty-state-text">
                            Create your first todo to get started!
                        </p>
                        <Button
                            variant="primary"
                            onClick={() => setShowCreateModal(true)}
                        >
                            Create Todo
                        </Button>
                    </div>
                ) : (
                    todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onEdit={handleEditTodo}
                            onDelete={handleDeleteTodo}
                            onToggleStatus={handleToggleStatus}
                        />
                    ))
                )}
            </div>

            {/* 创建模态框 */}
            {showCreateModal && (
                <Modal
                    title="Create New Todo"
                    onClose={() => setShowCreateModal(false)}
                >
                    <TodoForm
                        categories={categories}
                        onSubmit={handleCreateTodo}
                        onCancel={handleCancel}
                    />
                </Modal>
            )}

            {/* 编辑模态框 */}
            {editingTodo && (
                <Modal
                    title="Edit Todo"
                    onClose={() => setEditingTodo(null)}
                >
                    <TodoForm
                        initialData={editingTodo}
                        categories={categories}
                        onSubmit={handleUpdateTodo}
                        onCancel={handleCancel}
                    />
                </Modal>
            )}
        </div>
    );
};

/**
 * 简单模态框组件
 * 
 * 知识点：
 * - Portal（如果需要更好的实现可以用 ReactDOM.createPortal）
 * - 遮罩层
 * - 事件冒泡阻止
 */
const Modal = ({ title, children, onClose }) => {
    /**
     * 阻止点击内容区域关闭模态框
     * 
     * 知识点：事件冒泡
     */
    const handleContentClick = (e) => {
        e.stopPropagation();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={handleContentClick}>
                <div className="modal-header">
                    <h2 className="modal-title">{title}</h2>
                    <button className="modal-close" onClick={onClose}>
                        ✕
                    </button>
                </div>
                <div className="modal-body">
                    {children}
                </div>
            </div>
        </div>
    );
};