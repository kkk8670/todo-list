/**
 * 头部导航组件
 * 
 * 知识点：
 * - 导航栏设计
 * - 用户信息显示
 * - 下拉菜单（简化版）
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import './Header.css';

export const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <Link to="/dashboard" className="header-logo">
                    ✅ TodoApp
                </Link>

                {/* 用户信息 */}
                {user && (
                    <div className="header-user">
                        <div
                            className="user-avatar"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            {user.username[0].toUpperCase()}
                        </div>

                        {/* 下拉菜单 */}
                        {showDropdown && (
                            <div className="user-dropdown">
                                <div className="user-dropdown-header">
                                    <p className="user-dropdown-name">{user.username}</p>
                                    <p className="user-dropdown-email">{user.email}</p>
                                </div>
                                <div className="user-dropdown-divider"></div>
                                <button
                                    className="user-dropdown-item"
                                    onClick={handleLogout}
                                >
                                    🚪 Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
};