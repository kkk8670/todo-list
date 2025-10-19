/**
 * 首页（未登录）
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import './Home.css';

export const Home = () => {
    return (
        <div className="home-page">
            <div className="home-hero">
                <h1 className="home-title">Welcome to TodoApp</h1>
                <p className="home-subtitle">
                    Organize your tasks efficiently and boost your productivity
                </p>
                <div className="home-actions">
                    <Link to="/register">
                        <Button variant="primary" size="large">
                            Get Started
                        </Button>
                    </Link>
                    <Link to="/login">
                        <Button variant="ghost" size="large">
                            Sign In
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="home-features">
                <div className="feature-card">
                    <span className="feature-icon">✅</span>
                    <h3 className="feature-title">Easy Task Management</h3>
                    <p className="feature-description">
                        Create, update, and organize your todos with ease
                    </p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">📊</span>
                    <h3 className="feature-title">Track Progress</h3>
                    <p className="feature-description">
                        Monitor your productivity with insightful statistics
                    </p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">🏷️</span>
                    <h3 className="feature-title">Categories & Tags</h3>
                    <p className="feature-description">
                        Organize tasks with custom categories and tags
                    </p>
                </div>
            </div>
        </div>
    );
};