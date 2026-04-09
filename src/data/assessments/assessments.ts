export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: string | string[];
  points: number;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  passingScore: number;
}

export interface UserAnswer {
  questionId: string;
  answer: string | string[];
}

export interface AssessmentResult {
  id: string;
  assessmentId: string;
  userId: string;
  score: number;
  maxScore: number;
  answers: UserAnswer[];
  completedAt: string;
}

const assessments: Assessment[] = [
  {
    id: '1',
    title: 'React 基础知识测评',
    description: '测试你对 React 基础知识的掌握程度',
    questions: [
      {
        id: 'q1',
        text: 'React 中用于处理组件状态的钩子是？',
        type: 'multiple-choice',
        options: ['useState', 'useEffect', 'useContext', 'useReducer'],
        correctAnswer: 'useState',
        points: 10,
      },
      {
        id: 'q2',
        text: 'React 组件的渲染方法返回的是什么？',
        type: 'multiple-choice',
        options: ['DOM 元素', '虚拟 DOM', 'JavaScript 对象', 'HTML 字符串'],
        correctAnswer: '虚拟 DOM',
        points: 10,
      },
      {
        id: 'q3',
        text: 'useEffect 钩子可以用来处理组件的副作用，比如数据获取和订阅。',
        type: 'true-false',
        correctAnswer: 'true',
        points: 10,
      },
      {
        id: 'q4',
        text: 'React 中的 props 是可变的。',
        type: 'true-false',
        correctAnswer: 'false',
        points: 10,
      },
      {
        id: 'q5',
        text: '请简述 React 中的虚拟 DOM 是什么，以及它是如何提高性能的。',
        type: 'short-answer',
        correctAnswer: '虚拟 DOM 是 React 中用于表示 UI 的 JavaScript 对象。它通过减少直接操作 DOM 的次数，只更新需要变化的部分，从而提高性能。',
        points: 20,
      },
    ],
    passingScore: 60,
  },
  {
    id: '2',
    title: 'TypeScript 基础知识测评',
    description: '测试你对 TypeScript 基础知识的掌握程度',
    questions: [
      {
        id: 'q1',
        text: 'TypeScript 中用于定义函数类型的语法是？',
        type: 'multiple-choice',
        options: ['(param: type) => returnType', 'function(param: type): returnType', 'type Func = (param: type) => returnType', '以上都是'],
        correctAnswer: '以上都是',
        points: 10,
      },
      {
        id: 'q2',
        text: 'TypeScript 中的接口可以用来定义对象的形状。',
        type: 'true-false',
        correctAnswer: 'true',
        points: 10,
      },
      {
        id: 'q3',
        text: 'TypeScript 中的泛型可以用来创建可重用的组件。',
        type: 'true-false',
        correctAnswer: 'true',
        points: 10,
      },
      {
        id: 'q4',
        text: '请简述 TypeScript 中的类型断言是什么，以及它的使用场景。',
        type: 'short-answer',
        correctAnswer: '类型断言是 TypeScript 中用于告诉编译器一个值的具体类型的语法。它的使用场景包括：当你比编译器更了解一个值的类型时，或者当你需要将一个类型转换为另一个类型时。',
        points: 20,
      },
    ],
    passingScore: 50,
  },
];

export default assessments;