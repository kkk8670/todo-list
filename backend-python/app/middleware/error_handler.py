from fastapi import Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import IntegrityError
import traceback


async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """
    处理数据验证错误
    
    知识点：
    - Pydantic 验证失败时触发
    - 返回详细的验证错误信息
    """
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Invalid input data",
                "details": exc.errors()
            }
        }
    )


async def integrity_error_handler(request: Request, exc: IntegrityError):
    """
    处理数据库完整性错误
    
    知识点：
    - 违反唯一约束
    - 违反外键约束
    - 违反 NOT NULL 约束
    
    常见场景：
    - 邮箱已存在
    - 用户名已存在
    """
    error_message = str(exc.orig)
    
    # 检查是否是唯一约束错误
    if "unique constraint" in error_message.lower():
        if "email" in error_message.lower():
            message = "Email already exists"
        elif "username" in error_message.lower():
            message = "Username already exists"
        else:
            message = "Duplicate entry"
    else:
        message = "Database integrity error"
    
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "success": False,
            "error": {
                "code": "INTEGRITY_ERROR",
                "message": message
            }
        }
    )


async def general_exception_handler(request: Request, exc: Exception):
    """
    处理所有未捕获的异常
    
    知识点：兜底错误处理，避免服务器崩溃
    """
    # 打印错误堆栈（开发环境）
    print("❌ Unhandled exception:")
    print(traceback.format_exc())
    
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An unexpected error occurred"
            }
        }
    )


def setup_exception_handlers(app):
    """
    注册所有异常处理器
    
    知识点：全局异常处理配置
    """
    app.add_exception_handler(RequestValidationError, validation_exception_handler)
    app.add_exception_handler(IntegrityError, integrity_error_handler)
    app.add_exception_handler(Exception, general_exception_handler)
    
    print("✅ Exception handlers configured")