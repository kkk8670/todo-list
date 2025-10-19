/**
 * Todo 过滤器组件
 * 
 * 知识点：
 * - 状态提升：过滤状态由父组件管理
 * - 防抖：搜索输入防抖
 * - 事件处理
 */

import React, { useState, useEffect } from 'react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { useDebounce } from '../../hooks/useDebounce';
import { TODO_STATUS } from '../../utils/constants';
import './TodoFilter.css';

export const TodoFilter = ({ onFilterChange, stats }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');

    /**
     * 防抖搜索词
     * 
     * 知识点：
     * - useDebounce Hook 应用
     * - 减少 API 调用频率
     */
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    /**
     * 监听防抖后的搜索词变化
     * 
     * 知识点：useEffect 监听依赖变化
     */
    useEffect(() => {
        handleFilterChange();
    }, [debouncedSearchTerm, selectedStatus]);

    /**
     * 触发过滤变化回调
     * 
     * 知识点：
     * - 回调函数传递给父组件
     * - 父组件根据过滤条件重新获取数据
     */
    const handleFilterChange = () => {
        const filters = {};

        if (debouncedSearchTerm) {
            filters.search = debouncedSearchTerm;
        }

        if (selectedStatus !== 'all') {
            filters.status = selectedStatus;
        }

        onFilterChange(filters);
    };

    /**
     * 处理搜索输入
     * 
     * 知识点：受控组件
     */
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    /**
     * 处理状态过滤
     */
    const handleStatusChange = (status) => {
        setSelectedStatus(status);
    };

    /**
     * 清除所有过滤
     */
    const handleClearFilters = () => {
        setSearchTerm('');
        setSelectedStatus('all');
    };

    return (
        <div className="todo-filter">
            {/* 搜索框 */}
            <div className="filter-search">
                <Input
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="🔍 Search todos..."
                    fullWidth
                />
            </div>

            {/* 状态过滤按钮 */}
            <div className="filter-status-buttons">
                <Button
                    variant={selectedStatus === 'all' ? 'primary' : 'ghost'}
                    size="small"
                    onClick={() => handleStatusChange('all')}
                >
                    All {stats && `(${stats.total})`}
                </Button>
                <Button
                    variant={selectedStatus === TODO_STATUS.PENDING ? 'primary' : 'ghost'}
                    size="small"
                    onClick={() => handleStatusChange(TODO_STATUS.PENDING)}
                >
                    Pending {stats && `(${stats.pending})`}
                </Button>
                <Button
                    variant={selectedStatus === TODO_STATUS.IN_PROGRESS ? 'primary' : 'ghost'}
                    size="small"
                    onClick={() => handleStatusChange(TODO_STATUS.IN_PROGRESS)}
                >
                    In Progress {stats && `(${stats.in_progress})`}
                </Button>
                <Button
                    variant={selectedStatus === TODO_STATUS.COMPLETED ? 'primary' : 'ghost'}
                    size="small"
                    onClick={() => handleStatusChange(TODO_STATUS.COMPLETED)}
                >
                    Completed {stats && `(${stats.completed})`}
                </Button>
            </div>

            {/* 清除按钮 */}
            {(searchTerm || selectedStatus !== 'all') && (
                <Button
                    variant="secondary"
                    size="small"
                    onClick={handleClearFilters}
                >
                    Clear Filters
                </Button>
            )}
        </div>
    );
};