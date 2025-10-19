/**
 * 受保护路由组件
 * 
 * 知识点：
 * - 路由守卫：检查用户是否登录
 * - 条件渲染：根据状态渲染不同内容
 * - 重定向：Navigate 组件
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loading } from '../common/Loading';

export const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    /**
     * 加载中状态
     * 
     * 知识点：避免在检查认证状态前闪现登录页
     */
    if (loading) {
        return <Loading fullscreen />;
    }

    /**
     * 未登录，重定向到登录页
     * 
     * 知识点：
     * - Navigate 组件进行重定向
     * - replace: 不在历史记录中留下记录
     */
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    /**
     * 已登录，渲染子组件
     * 
     * 知识点：children props
     */
    return children;
};