// 课程类型定义
export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  coverImage: string;
  rating: number;
  enrolled: number;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  content: string;
  duration: string;
  codeExercise?: CodeExercise;
}

export interface CodeExercise {
  id: string;
  instructions: string;
  initialCode: string;
  solutionCode: string;
  testCases: TestCase[];
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
}

// 模拟课程数据
export const courses: Course[] = [
  {
    id: '1',
    title: 'React 从入门到精通',
    description: '全面学习 React 框架，从基础概念到高级特性，掌握现代前端开发技能',
    instructor: '张老师',
    duration: '40小时',
    level: 'beginner',
    category: '前端开发',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20course%20cover%20image%2C%20modern%20design%2C%20blue%20theme&image_size=landscape_16_9',
    rating: 4.8,
    enrolled: 1200,
    chapters: [
      {
        id: '1-1',
        title: 'React 简介',
        content: 'React 是一个用于构建用户界面的 JavaScript 库，由 Facebook 开发和维护。它允许开发者创建可重用的 UI 组件，高效地更新和渲染页面。',
        duration: '2小时'
      },
      {
        id: '1-2',
        title: 'JSX 语法',
        content: 'JSX 是一种 JavaScript 的语法扩展，看起来像是模板语言，但它具有 JavaScript 的全部功能。',
        duration: '2.5小时',
        codeExercise: {
          id: '1-2-exercise',
          instructions: '创建一个简单的 JSX 组件，显示 "Hello, React!" 文本',
          initialCode: 'import React from "react"\n\nfunction HelloWorld() {\n  return (\n    // 在这里添加 JSX 代码\n  )\n}\n\nexport default HelloWorld;',
          solutionCode: 'import React from "react"\n\nfunction HelloWorld() {\n  return (\n    <div>Hello, React!</div>\n  )\n}\n\nexport default HelloWorld;',
          testCases: [
            {
              id: '1',
              input: '',
              expectedOutput: 'Hello, React!'
            }
          ]
        }
      },
      {
        id: '1-3',
        title: '组件基础',
        content: 'React 组件是构建用户界面的基本单位，可以是函数组件或类组件。',
        duration: '3小时',
        codeExercise: {
          id: '1-3-exercise',
          instructions: '创建一个函数组件，接收 name 属性并显示 "Hello, {name}!"',
          initialCode: 'import React from "react"\n\ninterface GreetingProps {\n  name: string;\n}\n\nfunction Greeting(props: GreetingProps) {\n  return (\n    // 在这里添加代码\n  )\n}\n\nexport default Greeting;',
          solutionCode: 'import React from "react"\n\ninterface GreetingProps {\n  name: string;\n}\n\nfunction Greeting(props: GreetingProps) {\n  return (\n    <div>Hello, {props.name}!</div>\n  )\n}\n\nexport default Greeting;',
          testCases: [
            {
              id: '1',
              input: '{"name": "Alice"}',
              expectedOutput: 'Hello, Alice!'
            },
            {
              id: '2',
              input: '{"name": "Bob"}',
              expectedOutput: 'Hello, Bob!'
            }
          ]
        }
      }
    ]
  },
  {
    id: '2',
    title: 'TypeScript 实战',
    description: '学习 TypeScript 的核心概念和最佳实践，提升代码质量和开发效率',
    instructor: '李老师',
    duration: '30小时',
    level: 'intermediate',
    category: '前端开发',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20course%20cover%20image%2C%20modern%20design%2C%20blue%20and%20yellow%20theme&image_size=landscape_16_9',
    rating: 4.9,
    enrolled: 850,
    chapters: [
      {
        id: '2-1',
        title: 'TypeScript 简介',
        content: 'TypeScript 是 JavaScript 的超集，添加了类型系统和其他特性，使代码更加健壮。',
        duration: '2小时'
      },
      {
        id: '2-2',
        title: '类型系统',
        content: '学习 TypeScript 的类型系统，包括基本类型、接口、泛型等。',
        duration: '3小时'
      }
    ]
  },
  {
    id: '3',
    title: 'Node.js 后端开发',
    description: '掌握 Node.js 核心概念和 Express 框架，构建高性能后端服务',
    instructor: '王老师',
    duration: '45小时',
    level: 'intermediate',
    category: '后端开发',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20course%20cover%20image%2C%20modern%20design%2C%20green%20theme&image_size=landscape_16_9',
    rating: 4.7,
    enrolled: 920,
    chapters: [
      {
        id: '3-1',
        title: 'Node.js 简介',
        content: 'Node.js 是一个基于 Chrome V8 引擎的 JavaScript 运行时，用于构建高性能的网络应用。',
        duration: '2.5小时'
      },
      {
        id: '3-2',
        title: 'Express 框架',
        content: 'Express 是一个简洁而灵活的 Node.js Web 应用框架，提供了强大的特性来构建 Web 和移动应用。',
        duration: '3.5小时'
      }
    ]
  },
  {
    id: '4',
    title: 'Python 数据分析',
    description: '学习 Python 数据分析库，如 NumPy、Pandas 和 Matplotlib，掌握数据处理和可视化技能',
    instructor: '刘老师',
    duration: '35小时',
    level: 'beginner',
    category: '数据科学',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover%20image%2C%20modern%20design%2C%20purple%20theme&image_size=landscape_16_9',
    rating: 4.6,
    enrolled: 780,
    chapters: [
      {
        id: '4-1',
        title: 'Python 基础',
        content: '复习 Python 基础知识，包括数据类型、控制流、函数等。',
        duration: '2小时'
      },
      {
        id: '4-2',
        title: 'NumPy 库',
        content: '学习 NumPy 库的基本使用，包括数组操作、数学函数等。',
        duration: '3小时'
      }
    ]
  },
  {
    id: '5',
    title: 'Docker 容器化技术',
    description: '掌握 Docker 容器化技术，学习如何构建、部署和管理容器',
    instructor: '陈老师',
    duration: '25小时',
    level: 'advanced',
    category: 'DevOps',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Docker%20course%20cover%20image%2C%20modern%20design%2C%20orange%20theme&image_size=landscape_16_9',
    rating: 4.8,
    enrolled: 650,
    chapters: [
      {
        id: '5-1',
        title: 'Docker 简介',
        content: 'Docker 是一个开源的容器化平台，允许开发者将应用及其依赖打包到一个轻量级、可移植的容器中。',
        duration: '2小时'
      },
      {
        id: '5-2',
        title: 'Docker 命令',
        content: '学习 Docker 的基本命令，包括镜像管理、容器管理等。',
        duration: '2.5小时'
      }
    ]
  },
  {
    id: '6',
    title: 'React Native 移动开发',
    description: '学习使用 React Native 构建跨平台移动应用，一次编写，多平台运行',
    instructor: '赵老师',
    duration: '40小时',
    level: 'intermediate',
    category: '移动开发',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20Native%20course%20cover%20image%2C%20modern%20design%2C%20red%20theme&image_size=landscape_16_9',
    rating: 4.7,
    enrolled: 820,
    chapters: [
      {
        id: '6-1',
        title: 'React Native 简介',
        content: 'React Native 是 Facebook 开发的一个开源框架，用于构建跨平台的移动应用。',
        duration: '2小时'
      },
      {
        id: '6-2',
        title: '组件开发',
        content: '学习 React Native 的组件开发，包括内置组件和自定义组件。',
        duration: '3小时'
      }
    ]
  }
];
