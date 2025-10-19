/**
 * 按钮组件
 * 
 * 知识点：
 * - Props 传递
 * - 条件类名
 * - 组件复用
 */

import React from 'react';
import './Button.css';

export const Button = ({
    children,
    variant = 'primary',  // primary, secondary, danger, ghost
    size = 'medium',      // small, medium, large
    fullWidth = false,
    disabled = false,
    loading = false,
    onClick,
    type = 'button',
    ...rest  // 其他 HTML 属性
}) => {
    /**
     * 构建类名
     * 
     * 知识点：动态类名拼接
     */
    const classNames = [
        'btn',
        `btn-${variant}`,
        `btn-${size}`,
        fullWidth && 'btn-full-width',
        loading && 'btn-loading',
    ]
        .filter(Boolean)  // 过滤掉 false/null/undefined
        .join(' ');

    return (
        <button
            type={type}
            className={classNames}
            disabled={disabled || loading}
            onClick={onClick}
            {...rest}
        >
            {loading && <span className="btn-spinner"></span>}
            <span className={loading ? 'btn-content-loading' : ''}>
                {children}
            </span>
        </button>
    );
};