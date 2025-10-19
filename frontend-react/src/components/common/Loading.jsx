/**
 * 加载指示器组件
 * 
 * 知识点：简单的展示组件
 */

import React from 'react';
import './Loading.css';

export const Loading = ({ size = 'medium', fullscreen = false }) => {
    const sizeClass = `spinner-${size}`;

    if (fullscreen) {
        return (
            <div className="loading-fullscreen">
                <div className={`spinner ${sizeClass}`}></div>
                <p>Loading...</p>
            </div>
        );
    }

    return <div className={`spinner ${sizeClass}`}></div>;
};