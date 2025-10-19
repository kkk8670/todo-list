/**
 * 输入框组件
 * 
 * 知识点：
 * - 受控组件：value 由父组件控制
 * - 事件处理：onChange 回调
 * - Props 传递和默认值
 */

import React from 'react';
import './Input.css';

export const Input = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    error,
    disabled = false,
    required = false,
    fullWidth = false,
    ...rest
}) => {
    const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`input-wrapper ${fullWidth ? 'input-full-width' : ''}`}>
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}

            <input
                id={inputId}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
                className={`input ${error ? 'input-error' : ''}`}
                {...rest}
            />

            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
};

/**
 * 文本域组件
 */
export const TextArea = ({
    label,
    value,
    onChange,
    placeholder,
    error,
    disabled = false,
    required = false,
    rows = 4,
    fullWidth = false,
    ...rest
}) => {
    const textareaId = `textarea-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`input-wrapper ${fullWidth ? 'input-full-width' : ''}`}>
            {label && (
                <label htmlFor={textareaId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}

            <textarea
                id={textareaId}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
                rows={rows}
                className={`input textarea ${error ? 'input-error' : ''}`}
                {...rest}
            />

            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
};