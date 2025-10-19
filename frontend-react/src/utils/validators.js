/**
 * 验证工具
 * 
 * 知识点：
 * - 前端输入验证
 * - XSS 防护（转义HTML）
 */

/**
 * 验证邮箱格式
 */
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

/**
 * 验证密码强度
 */
export const validatePassword = (password) => {
    if (password.length < 6) {
        return 'Password must be at least 6 characters';
    }
    return null;
};

/**
 * 验证用户名
 */
export const validateUsername = (username) => {
    if (username.length < 3) {
        return 'Username must be at least 3 characters';
    }
    if (username.length > 50) {
        return 'Username must be less than 50 characters';
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return 'Username can only contain letters, numbers, and underscores';
    }
    return null;
};

/**
 * 转义 HTML（防止 XSS）
 * 
 * 知识点：XSS 防护
 */
export const escapeHtml = (text) => {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
};

/**
 * 验证任务标题
 */
export const validateTodoTitle = (title) => {
    if (!title || title.trim().length === 0) {
        return 'Title is required';
    }
    if (title.length > 200) {
        return 'Title must be less than 200 characters';
    }
    return null;
};