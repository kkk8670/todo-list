/**
 * 登录表单组件
 * 
 * 知识点：
 * - 受控组件：表单输入由 state 控制
 * - 事件处理：onChange, onSubmit
 * - 表单验证
 * - 异步提交
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { validateEmail } from '../../utils/validators';
import './AuthForm.css';

export const LoginForm = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    // 表单状态
    // 知识点：useState 管理多个表单字段
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    // UI 状态
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    /**
     * 处理输入变化
     * 
     * 知识点：
     * - 受控组件的核心
     * - 事件对象 e
     * - 计算属性名 [name]
     * - 展开运算符更新对象
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        // 更新表单数据
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // 清除该字段的错误
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    /**
     * 验证表单
     * 
     * 知识点：前端验证
     */
    const validateForm = () => {
        const newErrors = {};

        // 验证邮箱
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        // 验证密码
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    /**
     * 处理表单提交
     * 
     * 知识点：
     * - 阻止默认提交行为
     * - 异步操作
     * - 错误处理
     * - 导航跳转
     */
    const handleSubmit = async (e) => {
        e.preventDefault(); // 阻止表单默认提交

        // 验证表单
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setServerError('');

        try {
            // 调用登录函数
            const result = await login(formData.email, formData.password);

            if (result.success) {
                // 登录成功，跳转到首页
                navigate('/dashboard');
            } else {
                // 登录失败，显示错误
                setServerError(result.error || 'Login failed');
            }
        } catch (err) {
            setServerError(err.message || 'An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Sign in to your account</p>

                {/* 服务器错误提示 */}
                {serverError && (
                    <div className="alert alert-error">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    {/* 邮箱输入 */}
                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        error={errors.email}
                        required
                        fullWidth
                        autoComplete="email"
                    />

                    {/* 密码输入 */}
                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        error={errors.password}
                        required
                        fullWidth
                        autoComplete="current-password"
                    />

                    {/* 提交按钮 */}
                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        loading={loading}
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </form>

                {/* 注册链接 */}
                <p className="auth-footer">
                    Don't have an account?{' '}
                    <Link to="/register" className="auth-link">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};