/**
 * API 客户端
 * 
 * 知识点：
 * - fetch API 的封装
 * - JWT Token 自动添加
 * - 统一错误处理
 * - 请求拦截
 */

export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    VERSION: import.meta.env.VITE_API_VERSION || 'v1',
};

class ApiClient {
    constructor() {
        this.baseURL = `${API_CONFIG.BASE_URL}/${API_CONFIG.VERSION}`;
    }

    /**
     * 获取认证头
     * 
     * 知识点：从 localStorage 读取 token
     */
    getAuthHeaders() {
        const token = localStorage.getItem('token');
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    }

    /**
     * 通用请求方法
     * 
     * 知识点：
     * - async/await 异步处理
     * - try-catch 错误处理
     * - HTTP 状态码判断
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;

        const config = {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...this.getAuthHeaders(),
                ...options.headers,
            },
        };

        try {
            const response = await fetch(url, config);

            // 处理 204 No Content
            if (response.status === 204) {
                return null;
            }

            const data = await response.json();

            // 知识点：HTTP 状态码处理
            if (!response.ok) {
                // 401 Unauthorized - Token 过期或无效
                if (response.status === 401) {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                    throw new Error('Session expired. Please login again.');
                }

                // 其他错误
                throw new Error(data.error?.message || data.detail || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    /**
     * GET 请求
     */
    get(endpoint, params = {}) {
        // 知识点：构建查询字符串
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;

        return this.request(url, {
            method: 'GET',
        });
    }

    /**
     * POST 请求
     */
    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    /**
     * PUT 请求
     */
    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    /**
     * PATCH 请求
     */
    patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
    }

    /**
     * DELETE 请求
     */
    delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE',
        });
    }
}

// 创建并导出单例
export const api = new ApiClient();