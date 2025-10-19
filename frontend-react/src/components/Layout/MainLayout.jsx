/**
 * 主布局组件
 * 
 * 知识点：布局组件
 */

import React from 'react';
import { Header } from './Header';
import './MainLayout.css';

export const MainLayout = ({ children }) => {
    return (
        <div className="main-layout">
            <Header />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
};