/**
 * Todo 自定义 Hook
 * 
 * 知识点：
 * - 自定义 Hook：封装可复用的逻辑
 * - useState：管理 todos 状态
 * - useEffect：组件挂载时获取数据
 * - 异步操作：API 调用
 */

import { useState, useEffect, useCallback } from 'react';
import { todoService } from '../services/todoService';

export const useTodos = (filters = {}) => {
    // 状态定义
    const [todos, setTodos] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * 获取任务列表
     * 
     * 知识点：
     * - useCallback：缓存函数引用
     * - 依赖数组：filters 变化时重新创建函数
     * - 避免子组件不必要的重渲染
     */
    const fetchTodos = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await todoService.getTodos(filters);

            if (result.success) {
                setTodos(result.data.todos || result.data);
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [filters]); // 依赖 filters，filters 变化时重新创建

    /**
     * 获取统计信息
     */
    const fetchStats = useCallback(async () => {
        try {
            const result = await todoService.getStats();
            if (result.success) {
                setStats(result.data);
            }
        } catch (err) {
            console.error('Fetch stats error:', err);
        }
    }, []);

    /**
     * 初始化：获取数据
     * 
     * 知识点：
     * - useEffect：副作用
     * - 依赖 fetchTodos 和 fetchStats
     */
    // ==== update: 抖动 =====
    // useEffect(() => {
    //     fetchTodos();
    //     fetchStats();
    // }, [fetchTodos, fetchStats]);
    useEffect(() => {
        let mounted = true;

        const init = async () => {
            try {
                if (mounted) await fetchTodos();
                if (mounted) await fetchStats();
            } catch (err) {
                console.error("Init fetch error:", err);
            }
        };

        init();

        return () => { mounted = false };
    }, []); // 空数组，组件挂载时只执行一次
    // ======================

    /**
     * 创建任务
     * 
     * 知识点：
     * - 乐观更新：立即更新UI，不等待服务器响应
     * - 错误回滚：失败时恢复原状态
     */
    const createTodo = async (todoData) => {
        try {
            const result = await todoService.createTodo(todoData);

            if (result.success) {
                // 添加到列表开头
                setTodos((prevTodos) => [result.data, ...prevTodos]);
                // 刷新统计
                fetchStats();
                return { success: true };
            }

            return { success: false, error: result.error };
        } catch (err) {
            return { success: false, error: err.message };
        }
    };

    /**
     * 更新任务
     * 
     * 知识点：
     * - 不可变更新：使用 map 创建新数组
     * - 保持引用不变的项
     */
    const updateTodo = async (id, todoData) => {
        try {
            const result = await todoService.updateTodo(id, todoData);

            if (result.success) {
                // 更新列表中的项
                setTodos((prevTodos) =>
                    prevTodos.map((todo) =>
                        todo.id === id ? result.data : todo
                    )
                );
                fetchStats();
                return { success: true };
            }

            return { success: false, error: result.error };
        } catch (err) {
            return { success: false, error: err.message };
        }
    };

    /**
     * 删除任务
     * 
     * 知识点：
     * - 使用 filter 创建新数组
     * - 过滤掉删除的项
     */
    const deleteTodo = async (id) => {
        try {
            const result = await todoService.deleteTodo(id);

            if (result.success) {
                // 从列表中移除
                setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
                fetchStats();
                return { success: true };
            }

            return { success: false, error: result.error };
        } catch (err) {
            return { success: false, error: err.message };
        }
    };

    /**
     * 切换任务状态
     * 
     * 知识点：快捷操作封装
     */
    const toggleTodoStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
        return await updateTodo(id, { status: newStatus });
    };

    // 返回所有数据和方法
    return {
        todos,
        stats,
        loading,
        error,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleTodoStatus,
        refreshTodos: fetchTodos,
        refreshStats: fetchStats,
    };
};