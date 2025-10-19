/**
 * Dashboard 页面
 * 
 * 知识点：受保护的页面
 */

import React from 'react';
import { MainLayout } from '../components/Layout/MainLayout';
import { TodoList } from '../components/Todo/TodoList';

export const Dashboard = () => {
    return (
        <MainLayout>
            <TodoList />
        </MainLayout>
    );
};