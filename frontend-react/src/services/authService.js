/**
 * 认证服务
 * 
 * 知识点：
 * - 业务逻辑封装
 * - API 调用封装
 * - Token 管理
 */

import { api } from './api';

export const authService = {
    /**
     * 用户注册
     */
    async register(userData) {
        try {
            const response = await api.post('/auth/register', userData);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 用户登录
     * 
     * 知识点：
     * - 保存 token 到 localStorage
     * - 返回标准化的响应格式
     */
    async login(credentials) {
        try {
            const response = await api.post('/auth/login', credentials);

            // 保存 token
            if (response.access_token) {
                localStorage.setItem('token', response.access_token);
            }

            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 登出
     * 
     * 知识点：清除本地存储的 token
     */
    async logout() {
        try {
            // 可选：调用后端登出接口
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // 无论如何都清除本地 token
            localStorage.removeItem('token');
        }
    },

    /**
     * 获取当前用户信息
     */
    async getCurrentUser() {
        try {
            const response = await api.get('/auth/me');
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 修改密码
     */
    async changePassword(passwordData) {
        try {
            const response = await api.post('/auth/change-password', passwordData);
            return { success: true, data: response };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * 检查是否已登录
     * 
     * 知识点：检查 token 是否存在
     */
    isAuthenticated() {
        return !!localStorage.getItem('token');
    },
};