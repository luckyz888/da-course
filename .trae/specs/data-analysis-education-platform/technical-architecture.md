# 数据分析在线教育平台 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[前端应用] --> B[Supabase Auth]
    A --> C[Supabase Database]
    A --> D[Supabase Storage]
    A --> E[Python Execution Service]
    E --> F[Sandbox Environment]
```

## 2. 技术描述
- **前端**：React@18 + TypeScript + Tailwind CSS + Vite
- **后端**：Supabase (认证、数据库、存储)
- **Python执行服务**：基于Docker的沙箱环境，用于安全执行用户代码
- **数据库**：Supabase (PostgreSQL)
- **部署**：Cloudflare Pages

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 首页 |
| /courses | 课程中心 |
| /courses/:id | 课程详情页 |
| /courses/:id/learn | 课程学习页面 |
| /practice | 练习模块 |
| /assessments | 测评系统 |
| /achievements | 成就系统 |
| /profile | 个人中心 |
| /login | 登录页面 |
| /register | 注册页面 |

## 4. API定义

### 4.1 认证相关API
- **登录**：`POST /auth/login` - 用户名/密码登录
- **注册**：`POST /auth/register` - 新用户注册
- **社交登录**：`GET /auth/oauth/:provider` - 第三方平台登录

### 4.2 课程相关API
- **获取课程列表**：`GET /api/courses` - 获取所有课程
- **获取课程详情**：`GET /api/courses/:id` - 获取指定课程详情
- **获取课程章节**：`GET /api/courses/:id/sections` - 获取课程章节
- **获取章节内容**：`GET /api/sections/:id` - 获取章节详细内容

### 4.3 学习相关API
- **保存学习进度**：`POST /api/progress` - 保存学习进度
- **获取学习进度**：`GET /api/progress/:userId` - 获取用户学习进度

### 4.4 练习相关API
- **获取练习题目**：`GET /api/exercises/:id` - 获取练习题目
- **提交练习答案**：`POST /api/exercises/:id/submit` - 提交练习答案
- **获取练习结果**：`GET /api/exercises/:id/result` - 获取练习结果

### 4.5 测评相关API
- **获取测评题目**：`GET /api/assessments/:id` - 获取测评题目
- **提交测评答案**：`POST /api/assessments/:id/submit` - 提交测评答案
- **获取测评结果**：`GET /api/assessments/:id/result` - 获取测评结果

### 4.6 成就相关API
- **获取用户成就**：`GET /api/achievements/:userId` - 获取用户成就
- **获取排行榜**：`GET /api/leaderboard` - 获取学习排行榜

### 4.7 Python代码执行API
- **执行Python代码**：`POST /api/execute` - 执行用户提交的Python代码

## 5. 服务器架构图

```mermaid
graph TD
    A[前端请求] --> B[Supabase Auth]
    A --> C[API Gateway]
    C --> D[课程服务]
    C --> E[练习服务]
    C --> F[测评服务]
    C --> G[成就服务]
    C --> H[代码执行服务]
    D --> I[Supabase Database]
    E --> I
    F --> I
    G --> I
    H --> J[Docker Sandbox]
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USERS ||--o{ COURSES : enrolls
    USERS ||--o{ PROGRESS : tracks
    USERS ||--o{ ACHIEVEMENTS : earns
    USERS ||--o{ SUBMISSIONS : submits
    COURSES ||--o{ SECTIONS : contains
    SECTIONS ||--o{ LESSONS : includes
    COURSES ||--o{ EXERCISES : has
    COURSES ||--o{ ASSESSMENTS : includes
    EXERCISES ||--o{ SUBMISSIONS : receives
    ASSESSMENTS ||--o{ SUBMISSIONS : receives
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : awarded
    USERS ||--o{ USER_ACHIEVEMENTS : has
```

### 6.2 数据定义语言

#### 用户表 (users)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'student',
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 课程表 (courses)
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  level TEXT,
  duration INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 章节表 (sections)
```sql
CREATE TABLE sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  order_num INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 课程内容表 (lessons)
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id UUID REFERENCES sections(id),
  title TEXT NOT NULL,
  content TEXT,
  type TEXT, -- video, document, code
  order_num INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 练习表 (exercises)
```sql
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  difficulty TEXT,
  solution TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 测评表 (assessments)
```sql
CREATE TABLE assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  total_points INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 测评题目表 (assessment_questions)
```sql
CREATE TABLE assessment_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id UUID REFERENCES assessments(id),
  question TEXT NOT NULL,
  type TEXT, -- multiple_choice, code, short_answer
  points INTEGER,
  order_num INTEGER
);
```

#### 提交表 (submissions)
```sql
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  exercise_id UUID REFERENCES exercises(id),
  assessment_id UUID REFERENCES assessments(id),
  answer TEXT,
  score INTEGER,
  feedback TEXT,
  submitted_at TIMESTAMP DEFAULT NOW()
);
```

#### 学习进度表 (progress)
```sql
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  lesson_id UUID REFERENCES lessons(id),
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP
);
```

#### 成就表 (achievements)
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  condition TEXT
);
```

#### 用户成就表 (user_achievements)
```sql
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  achievement_id UUID REFERENCES achievements(id),
  earned_at TIMESTAMP DEFAULT NOW()
);
```

#### 课程用户关联表 (course_users)
```sql
CREATE TABLE course_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  enrolled_at TIMESTAMP DEFAULT NOW()
);
```

## 7. 部署策略
- **前端**：使用Cloudflare Pages部署静态前端应用
- **后端**：使用Supabase作为BaaS服务
- **Python执行服务**：使用Docker容器在Cloudflare Workers或类似服务中运行

## 8. 安全考虑
- **代码执行**：使用Docker沙箱环境隔离用户代码执行
- **认证**：使用Supabase Auth进行安全的用户认证
- **数据保护**：实现适当的数据库权限和访问控制
- **输入验证**：对所有用户输入进行严格验证
- **CORS配置**：正确配置跨域资源共享

## 9. 性能优化
- **前端缓存**：使用浏览器缓存和CDN
- **数据库优化**：合理设计索引和查询
- **代码分割**：前端代码按需加载
- **资源压缩**：压缩静态资源
- **异步处理**：使用异步操作处理耗时任务