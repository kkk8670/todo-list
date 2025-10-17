```
backend-java/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── todoapp/
│   │   │           ├── TodoApplication.java
│   │   │           ├── config/
│   │   │           │   ├── SecurityConfig.java    # 【知识点：Spring Security】
│   │   │           │   ├── CorsConfig.java        # 【知识点：CORS】
│   │   │           │   └── DatabaseConfig.java
│   │   │           ├── controller/
│   │   │           │   ├── AuthController.java    # 【知识点：RESTful API】
│   │   │           │   ├── TodoController.java
│   │   │           │   └── CategoryController.java
│   │   │           ├── service/
│   │   │           │   ├── AuthService.java       # 【知识点：业务逻辑】
│   │   │           │   ├── TodoService.java       # 【知识点：N+1问题】
│   │   │           │   └── UserService.java
│   │   │           ├── repository/
│   │   │           │   ├── UserRepository.java    # 【知识点：JPA】
│   │   │           │   ├── TodoRepository.java
│   │   │           │   └── CategoryRepository.java
│   │   │           ├── model/
│   │   │           │   ├── entity/
│   │   │           │   │   ├── User.java
│   │   │           │   │   ├── Todo.java
│   │   │           │   │   └── Category.java
│   │   │           │   └── dto/
│   │   │           │       ├── AuthRequest.java
│   │   │           │       ├── TodoRequest.java
│   │   │           │       └── TodoResponse.java
│   │   │           ├── security/
│   │   │           │   ├── JwtTokenProvider.java  # 【知识点：JWT】
│   │   │           │   ├── JwtAuthenticationFilter.java
│   │   │           │   └── UserDetailsServiceImpl.java
│   │   │           ├── exception/
│   │   │           │   ├── GlobalExceptionHandler.java
│   │   │           │   └── CustomExceptions.java
│   │   │           └── util/
│   │   │               ├── PasswordEncoder.java   # 【知识点：bcrypt】
│   │   │               └── ValidationUtils.java   # 【知识点：输入验证】
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       └── db/
│   │           └── migration/
│   │               └── V1__Initial_schema.sql
│   └── test/
│       └── java/
│           └── com/
│               └── todoapp/
├── pom.xml
└── README.md
```