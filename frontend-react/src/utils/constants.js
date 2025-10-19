/**
 * 常量定义
 */

export const TODO_STATUS = {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
};

export const TODO_PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
};

export const STATUS_LABELS = {
    [TODO_STATUS.PENDING]: 'Pending',
    [TODO_STATUS.IN_PROGRESS]: 'In Progress',
    [TODO_STATUS.COMPLETED]: 'Completed',
};

export const PRIORITY_LABELS = {
    [TODO_PRIORITY.LOW]: 'Low',
    [TODO_PRIORITY.MEDIUM]: 'Medium',
    [TODO_PRIORITY.HIGH]: 'High',
};

export const STATUS_COLORS = {
    [TODO_STATUS.PENDING]: '#fbbf24',      // yellow
    [TODO_STATUS.IN_PROGRESS]: '#3b82f6',  // blue
    [TODO_STATUS.COMPLETED]: '#10b981',    // green
};

export const PRIORITY_COLORS = {
    [TODO_PRIORITY.LOW]: '#94a3b8',        // gray
    [TODO_PRIORITY.MEDIUM]: '#f59e0b',     // orange
    [TODO_PRIORITY.HIGH]: '#ef4444',       // red
};