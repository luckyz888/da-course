import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">关于我们</h2>
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">公司简介</h3>
        <p className="text-gray-600 mb-4">
          我们是一家专注于前端开发的技术公司，致力于为客户提供高质量的 web 应用解决方案。
          我们的团队由经验丰富的开发者组成，精通 React、TypeScript、Tailwind CSS 等现代前端技术。
        </p>
        <p className="text-gray-600 mb-4">
          我们的使命是通过技术创新，为用户创造更好的产品体验，帮助企业实现数字化转型。
        </p>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">我们的优势</h3>
        <ul className="list-disc pl-5 text-gray-600 space-y-2">
          <li>专业的前端开发团队</li>
          <li>丰富的项目经验</li>
          <li>注重用户体验</li>
          <li>使用最新的前端技术</li>
          <li>高效的开发流程</li>
        </ul>
      </div>
    </div>
  );
};

export default About;