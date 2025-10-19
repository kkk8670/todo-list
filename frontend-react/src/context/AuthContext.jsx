/**
 * 认证上下文
 * 
 * 知识点：
 * - Context API：跨组件共享状态
 * - useState：状态管理
 * - useEffect：副作用处理
 * - 闭包：函数访问外部变量
 */

import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService';

// 创建 Context
// 知识点：createContext 创建上下文对象
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // 状态定义
    // 知识点：useState Hook
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    /**
     * 初始化：检查用户登录状态
     * 
     * 知识点：
     * - useEffect：组件挂载时执行
     * - 空依赖数组 []：只执行一次
     * - 异步函数：async/await
     */
    useEffect(() => {
        const initAuth = async () => {
            try {
                // 检查是否有 token
                if (authService.isAuthenticated()) {
                    // 获取用户信息
                    const result = await authService.getCurrentUser();
                    if (result.success) {
                        setUser(result.data);
                    } else {
                        // Token 无效，清除
                        localStorage.removeItem('token');
                    }
                }
            } catch (err) {
                console.error('Auth initialization error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []); // 空依赖数组：只在组件挂载时执行一次

    /**
     * 登录函数
     * 
     * 知识点：
     * - 闭包：login 函数访问外部的 setUser, setError
     * - 异步操作：API 调用
     * - 状态更新
     */
    const login = async (email, password) => {
        try {
            setError(null);
            setLoading(true);

            const result = await authService.login({ email, password });

            if (result.success) {
                // 登录成功，获取用户信息
                const userResult = await authService.getCurrentUser();
                if (userResult.success) {
                    setUser(userResult.data);
                    return { success: true };
                }
            }

            setError(result.error);
            return { success: false, error: result.error };
        } catch (err) {
            const errorMessage = err.message || 'Login failed';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    /**
     * 注册函数
     * 
     * 知识点：同登录函数
     */
    const register = async (userData) => {
        try {
            setError(null);
            setLoading(true);

            const result = await authService.register(userData);

            if (result.success) {
                // 注册成功，自动登录
                return await login(userData.email, userData.password);
            }

            setError(result.error);
            return { success: false, error: result.error };
        } catch (err) {
            const errorMessage = err.message || 'Registration failed';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    /**
     * 登出函数
     * 
     * 知识点：清除状态和本地存储
     */
    const logout = async () => {
        try {
            await authService.logout();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            setUser(null);
            setError(null);
        }
    };

    /**
     * 刷新用户信息
     */
    const refreshUser = async () => {
        try {
            const result = await authService.getCurrentUser();
            if (result.success) {
                setUser(result.data);
            }
        } catch (err) {
            console.error('Refresh user error:', err);
        }
    };

    /**
     * Context 提供的值
     * 
     * 知识点：
     * - 所有子组件都可以访问这些值和函数
     * - 函数通过闭包访问状态
     */
    const value = {
        user,
        loading,
        error,
        login,
        register,
        logout,
        refreshUser,
        isAuthenticated: !!user, // 布尔值：是否已登录
    };

    // 知识点：Provider 组件包裹子组件，传递 value
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * 自定义 Hook：使用认证上下文
 * 
 * 知识点：
 * - 自定义 Hook
 * - useContext：访问 Context 值
 * - 错误处理：确保在 Provider 内使用
 */
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return context;
};