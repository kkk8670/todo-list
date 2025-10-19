/**
 * Todo 表单组件（创建/编辑）
 * 
 * 知识点：
 * - 表单复用：创建和编辑使用同一个组件
 * - 下拉选择
 * - 日期选择
 */

import React, { useState, useEffect } from 'react';
import { Input, TextArea } from '../common/Input';
import { Button } from '../common/Button';
import { TODO_STATUS, TODO_PRIORITY } from '../../utils/constants';
import { validateTodoTitle } from '../../utils/validators';
import './TodoForm.css';

export const TodoForm = ({
    initialData = null,
    categories = [],
    onSubmit,
    onCancel,
    loading = false,
}) => {
    // 表单数据
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: TODO_STATUS.PENDING,
        priority: TODO_PRIORITY.MEDIUM,
        category_id: '',
        due_date: '',
    });

    const [errors, setErrors] = useState({});

    /**
     * 初始化表单数据（编辑模式）
     * 
     * 知识点：useEffect 处理 props 变化
     */
    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                status: initialData.status || TODO_STATUS.PENDING,
                priority: initialData.priority || TODO_PRIORITY.MEDIUM,
                category_id: initialData.category_id || '',
                due_date: initialData.due_date
                    ? new Date(initialData.due_date).toISOString().slice(0, 16)
                    : '',
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        const titleError = validateTodoTitle(formData.title);
        if (titleError) {
            newErrors.title = titleError;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // 准备提交数据
        const submitData = {
            ...formData,
            category_id: formData.category_id ? parseInt(formData.category_id) : null,
            due_date: formData.due_date || null,
        };

        await onSubmit(submitData);
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <Input
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter todo title"
                error={errors.title}
                required
                fullWidth
            />

            <TextArea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description (optional)"
                rows={3}
                fullWidth
            />

            {/* 知识点：原生 select 元素 */}
            <div className="form-row">
                <div className="form-field">
                    <label className="form-label">Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value={TODO_STATUS.PENDING}>Pending</option>
                        <option value={TODO_STATUS.IN_PROGRESS}>In Progress</option>
                        <option value={TODO_STATUS.COMPLETED}>Completed</option>
                    </select>
                </div>

                <div className="form-field">
                    <label className="form-label">Priority</label>
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value={TODO_PRIORITY.LOW}>Low</option>
                        <option value={TODO_PRIORITY.MEDIUM}>Medium</option>
                        <option value={TODO_PRIORITY.HIGH}>High</option>
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-field">
                    <label className="form-label">Category</label>
                    <select
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">No Category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-field">
                    <label className="form-label">Due Date</label>
                    {/* 知识点：datetime-local 输入类型 */}
                    <input
                        type="datetime-local"
                        name="due_date"
                        value={formData.due_date}
                        onChange={handleChange}
                        className="form-select"
                    />
                </div>
            </div>

            <div className="form-actions">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    loading={loading}
                    disabled={loading}
                >
                    {initialData ? 'Update' : 'Create'}
                </Button>
            </div>
        </form>
    );
};