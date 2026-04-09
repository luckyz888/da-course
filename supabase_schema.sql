-- 1. 用户表 (users) - 由Supabase Auth自动创建，这里只添加额外字段
ALTER TABLE auth.users ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE auth.users ADD COLUMN IF NOT EXISTS avatar_url TEXT;
ALTER TABLE auth.users ADD COLUMN IF NOT EXISTS bio TEXT;

-- 2. 课程表 (courses)
CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  cover_image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);

-- 3. 章节表 (chapters)
CREATE TABLE IF NOT EXISTS public.chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  order_number INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 4. 课程内容表 (course_contents)
CREATE TABLE IF NOT EXISTS public.course_contents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID REFERENCES public.chapters(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 例如: 'video', 'text', 'quiz'
  title TEXT NOT NULL,
  content TEXT,
  video_url TEXT,
  order_number INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 5. 练习表 (exercises)
CREATE TABLE IF NOT EXISTS public.exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id UUID REFERENCES public.course_contents(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  instructions TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 6. 测评表 (assessments)
CREATE TABLE IF NOT EXISTS public.assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  passing_score INTEGER NOT NULL,
  time_limit INTEGER, -- 以分钟为单位
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 7. 测评题目表 (assessment_questions)
CREATE TABLE IF NOT EXISTS public.assessment_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL, -- 例如: 'multiple_choice', 'true_false', 'short_answer'
  options JSONB, -- 存储选项，适用于选择题
  correct_answer TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 1,
  order_number INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 8. 提交表 (submissions)
CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  exercise_id UUID REFERENCES public.exercises(id) ON DELETE CASCADE,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
  submission_data JSONB NOT NULL, -- 存储提交的答案
  score INTEGER,
  feedback TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  is_passed BOOLEAN
);

-- 9. 学习进度表 (learning_progress)
CREATE TABLE IF NOT EXISTS public.learning_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  content_id UUID REFERENCES public.course_contents(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT false,
  last_accessed TIMESTAMP WITH TIME ZONE DEFAULT now(),
  progress_percentage INTEGER DEFAULT 0
);

-- 10. 成就表 (achievements)
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  points INTEGER NOT NULL DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 11. 用户成就表 (user_achievements)
CREATE TABLE IF NOT EXISTS public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  achievement_id UUID REFERENCES public.achievements(id),
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, achievement_id)
);

-- 12. 课程用户关联表 (course_user_relations)
CREATE TABLE IF NOT EXISTS public.course_user_relations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  progress_percentage INTEGER DEFAULT 0,
  UNIQUE(user_id, course_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_chapters_course_id ON public.chapters(course_id);
CREATE INDEX IF NOT EXISTS idx_chapters_order_number ON public.chapters(order_number);
CREATE INDEX IF NOT EXISTS idx_course_contents_chapter_id ON public.course_contents(chapter_id);
CREATE INDEX IF NOT EXISTS idx_course_contents_order_number ON public.course_contents(order_number);
CREATE INDEX IF NOT EXISTS idx_exercises_content_id ON public.exercises(content_id);
CREATE INDEX IF NOT EXISTS idx_assessments_course_id ON public.assessments(course_id);
CREATE INDEX IF NOT EXISTS idx_assessment_questions_assessment_id ON public.assessment_questions(assessment_id);
CREATE INDEX IF NOT EXISTS idx_assessment_questions_order_number ON public.assessment_questions(order_number);
CREATE INDEX IF NOT EXISTS idx_submissions_user_id ON public.submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_exercise_id ON public.submissions(exercise_id);
CREATE INDEX IF NOT EXISTS idx_submissions_assessment_id ON public.submissions(assessment_id);
CREATE INDEX IF NOT EXISTS idx_learning_progress_user_id ON public.learning_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_progress_content_id ON public.learning_progress(content_id);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user_id ON public.user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_user_achievements_achievement_id ON public.user_achievements(achievement_id);
CREATE INDEX IF NOT EXISTS idx_course_user_relations_user_id ON public.course_user_relations(user_id);
CREATE INDEX IF NOT EXISTS idx_course_user_relations_course_id ON public.course_user_relations(course_id);

-- 配置权限
-- 允许认证用户访问和修改自己的数据
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view all courses" ON public.courses FOR SELECT USING (true);
CREATE POLICY "Users can create courses" ON public.courses FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update their own courses" ON public.courses FOR UPDATE USING (created_by = auth.uid());
CREATE POLICY "Users can delete their own courses" ON public.courses FOR DELETE USING (created_by = auth.uid());

ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view chapters of public courses" ON public.chapters FOR SELECT USING (true);
CREATE POLICY "Users can create chapters for their courses" ON public.chapters FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update chapters of their courses" ON public.chapters FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Users can delete chapters of their courses" ON public.chapters FOR DELETE USING (auth.role() = 'authenticated');

ALTER TABLE public.course_contents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view course contents" ON public.course_contents FOR SELECT USING (true);
CREATE POLICY "Users can create course contents" ON public.course_contents FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update course contents" ON public.course_contents FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Users can delete course contents" ON public.course_contents FOR DELETE USING (auth.role() = 'authenticated');

ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view exercises" ON public.exercises FOR SELECT USING (true);
CREATE POLICY "Users can create exercises" ON public.exercises FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update exercises" ON public.exercises FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Users can delete exercises" ON public.exercises FOR DELETE USING (auth.role() = 'authenticated');

ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view assessments" ON public.assessments FOR SELECT USING (true);
CREATE POLICY "Users can create assessments" ON public.assessments FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update assessments" ON public.assessments FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Users can delete assessments" ON public.assessments FOR DELETE USING (auth.role() = 'authenticated');

ALTER TABLE public.assessment_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view assessment questions" ON public.assessment_questions FOR SELECT USING (true);
CREATE POLICY "Users can create assessment questions" ON public.assessment_questions FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update assessment questions" ON public.assessment_questions FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Users can delete assessment questions" ON public.assessment_questions FOR DELETE USING (auth.role() = 'authenticated');

ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own submissions" ON public.submissions FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create submissions" ON public.submissions FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update their own submissions" ON public.submissions FOR UPDATE USING (user_id = auth.uid());

ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own learning progress" ON public.learning_progress FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create learning progress" ON public.learning_progress FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update their own learning progress" ON public.learning_progress FOR UPDATE USING (user_id = auth.uid());

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view all achievements" ON public.achievements FOR SELECT USING (true);

ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own achievements" ON public.user_achievements FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can earn achievements" ON public.user_achievements FOR INSERT WITH CHECK (user_id = auth.uid());

ALTER TABLE public.course_user_relations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own course relations" ON public.course_user_relations FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can enroll in courses" ON public.course_user_relations FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update their own course relations" ON public.course_user_relations FOR UPDATE USING (user_id = auth.uid());

-- 初始化基础数据
-- 初始化一些成就
INSERT INTO public.achievements (title, description, icon, points) VALUES
('首次登录', '完成首次登录', 'login', 10),
('完成第一门课程', '完成你的第一门课程', 'course', 50),
('连续学习7天', '连续学习7天', 'streak', 30),
('提交10次练习', '提交10次练习', 'exercise', 20),
('通过5次测评', '通过5次测评', 'assessment', 40)
ON CONFLICT DO NOTHING;

-- 初始化一门示例课程
INSERT INTO public.courses (title, description, cover_image) VALUES
('编程入门', '学习编程的基础知识', 'https://example.com/cover1.jpg')
ON CONFLICT DO NOTHING;

-- 为示例课程添加章节
INSERT INTO public.chapters (course_id, title, order_number) VALUES
((SELECT id FROM public.courses WHERE title = '编程入门'), '第一章：编程基础', 1),
((SELECT id FROM public.courses WHERE title = '编程入门'), '第二章：数据类型', 2),
((SELECT id FROM public.courses WHERE title = '编程入门'), '第三章：控制流', 3)
ON CONFLICT DO NOTHING;

-- 为章节添加内容
INSERT INTO public.course_contents (chapter_id, type, title, content, order_number) VALUES
((SELECT id FROM public.chapters WHERE title = '第一章：编程基础'), 'text', '什么是编程', '编程是使用计算机语言编写指令的过程...', 1),
((SELECT id FROM public.chapters WHERE title = '第一章：编程基础'), 'video', '编程环境搭建', NULL, 2),
((SELECT id FROM public.chapters WHERE title = '第二章：数据类型'), 'text', '基本数据类型', '包括整数、浮点数、字符串等...', 1),
((SELECT id FROM public.chapters WHERE title = '第二章：数据类型'), 'text', '复合数据类型', '包括数组、对象等...', 2),
((SELECT id FROM public.chapters WHERE title = '第三章：控制流'), 'text', '条件语句', '包括if、else等...', 1),
((SELECT id FROM public.chapters WHERE title = '第三章：控制流'), 'text', '循环语句', '包括for、while等...', 2)
ON CONFLICT DO NOTHING;

-- 为内容添加练习
INSERT INTO public.exercises (content_id, title, description, instructions) VALUES
((SELECT id FROM public.course_contents WHERE title = '什么是编程'), '编程概念测验', '测试你对编程概念的理解', '请回答以下问题：\n1. 什么是编程？\n2. 编程的基本步骤是什么？'),
((SELECT id FROM public.course_contents WHERE title = '基本数据类型'), '数据类型练习', '练习使用不同的数据类型', '请创建一个包含不同数据类型的程序')
ON CONFLICT DO NOTHING;

-- 为课程添加测评
INSERT INTO public.assessments (course_id, title, description, passing_score) VALUES
((SELECT id FROM public.courses WHERE title = '编程入门'), '编程基础测评', '测试你对编程基础的掌握程度', 60)
ON CONFLICT DO NOTHING;

-- 为测评添加题目
INSERT INTO public.assessment_questions (assessment_id, question_text, question_type, options, correct_answer, points, order_number) VALUES
((SELECT id FROM public.assessments WHERE title = '编程基础测评'), '以下哪个是编程语言？', 'multiple_choice', '{"A": "HTML", "B": "CSS", "C": "JavaScript", "D": "XML"}', 'C', 10, 1),
((SELECT id FROM public.assessments WHERE title = '编程基础测评'), '编程的核心是解决问题', 'true_false', NULL, 'true', 5, 2),
((SELECT id FROM public.assessments WHERE title = '编程基础测评'), '什么是变量？', 'short_answer', NULL, '变量是存储数据的容器', 15, 3)
ON CONFLICT DO NOTHING;