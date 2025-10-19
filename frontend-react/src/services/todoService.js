/**
 * Todo 服务
 * 
 * 知识点：封装所有 Todo 相关的 API 调用
 */

import { api } from './api';

export const todoService = {
    /**
     * 获取所有任务
     */
    async getTodos(params = {}) {
        try {
            const response = await api.get('/todos', params);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 获取单个任务
     */
    async getTodo(id) {
        try {
            const response = await api.get(`/todos/${id}`);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 创建任务
     */
    async createTodo(todoData) {
        try {
            const response = await api.post('/todos', todoData);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 更新任务
     */
    async updateTodo(id, todoData) {
        try {
            const response = await api.put(`/todos/${id}`, todoData);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 部分更新任务
     */
    async patchTodo(id, todoData) {
        try {
            const response = await api.patch(`/todos/${id}`, todoData);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 删除任务
     */
    async deleteTodo(id) {
        try {
            await api.delete(`/todos/${id}`);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 获取任务统计
     */
    async getStats() {
        try {
            const response = await api.get('/todos/stats');
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 获取所有分类
     */
    async getCategories() {
        try {
            const response = await api.get('/categories');
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 创建分类
     */
    async createCategory(categoryData) {
        try {
            const response = await api.post('/categories', categoryData);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
};