/**
 * 防抖 Hook
 * 
 * 知识点：
 * - 防抖（Debounce）：延迟执行，多次触发只执行最后一次
 * - 应用场景：搜索输入、窗口resize等
 * - 性能优化：减少不必要的API调用
 */

import { useState, useEffect } from 'react';

export const useDebounce = (value, delay = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        /**
         * 设置定时器
         * 
         * 知识点：
         * - setTimeout：延迟执行
         * - 闭包：访问外部的 value 和 setDebouncedValue
         */
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        /**
         * 清理函数
         * 
         * 知识点：
         * - useEffect 返回清理函数
         * - 在下次执行前或组件卸载时执行
         * - clearTimeout：取消定时器
         * 
         * 防抖原理：
         * 1. 用户输入 "a"，设置500ms后更新
         * 2. 300ms后用户输入 "b"，清除上次的定时器，重新设置500ms
         * 3. 500ms内没有新输入，执行更新
         */
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]); // 依赖 value 和 delay

    return debouncedValue;
};

/**
 * 使用示例：
 * 
 * const SearchComponent = () => {
 *   const [searchTerm, setSearchTerm] = useState('');
 *   const debouncedSearchTerm = useDebounce(searchTerm, 500);
 * 
 *   useEffect(() => {
 *     // 只在停止输入500ms后才调用API
 *     if (debouncedSearchTerm) {
 *       searchAPI(debouncedSearchTerm);
 *     }
 *   }, [debouncedSearchTerm]);
 * 
 *   return (
 *     <input
 *       value={searchTerm}
 *       onChange={(e) => setSearchTerm(e.target.value)}
 *     />
 *   );
 * };
 */