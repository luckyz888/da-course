import React, { useState } from 'react';

// 模拟课程数据
const courses = [
  {
    id: 1,
    title: 'React 基础入门',
    description: '学习 React 的核心概念和基本组件开发',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20programming%20course%20cover%20with%20modern%20design&image_size=square',
    level: '初级',
    category: '前端开发',
    rating: 4.8
  },
  {
    id: 2,
    title: 'TypeScript 高级编程',
    description: '掌握 TypeScript 的高级特性和最佳实践',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20advanced%20programming%20course%20cover&image_size=square',
    level: '高级',
    category: '前端开发',
    rating: 4.9
  },
  {
    id: 3,
    title: 'Node.js 后端开发',
    description: '学习 Node.js 构建高性能后端服务',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20backend%20development%20course%20cover&image_size=square',
    level: '中级',
    category: '后端开发',
    rating: 4.7
  },
  {
    id: 4,
    title: '数据结构与算法',
    description: '深入理解计算机科学的核心概念',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Data%20structures%20and%20algorithms%20course%20cover&image_size=square',
    level: '高级',
    category: '计算机科学',
    rating: 4.9
  }
];

// 模拟活动数据
const events = [
  {
    id: 1,
    title: '2026 前端技术峰会',
    date: '2026-05-15',
    description: '汇聚全球前端技术专家，分享最新技术趋势',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Frontend%20technology%20conference%20event%20banner&image_size=landscape_16_9'
  },
  {
    id: 2,
    title: 'React 实战工作坊',
    date: '2026-04-20',
    description: '从零开始构建 React 应用，掌握实战技巧',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20workshop%20event%20banner&image_size=landscape_16_9'
  },
  {
    id: 3,
    title: 'TypeScript 最佳实践分享',
    date: '2026-04-28',
    description: '学习 TypeScript 在大型项目中的应用',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20best%20practices%20seminar%20banner&image_size=landscape_16_9'
  }
];

// 课程体系数据
const courseCategories = [
  {
    id: 'frontend',
    title: '前端开发',
    description: '包括 HTML、CSS、JavaScript、React、Vue 等前端技术',
    courses: 45,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Frontend%20development%20course%20category&image_size=square'
  },
  {
    id: 'backend',
    title: '后端开发',
    description: '包括 Node.js、Python、Java、PHP 等后端技术',
    courses: 38,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Backend%20development%20course%20category&image_size=square'
  },
  {
    id: 'mobile',
    title: '移动开发',
    description: '包括 React Native、Flutter、iOS、Android 等移动技术',
    courses: 25,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mobile%20development%20course%20category&image_size=square'
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: '包括 CI/CD、容器化、云服务等 DevOps 技术',
    courses: 18,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=DevOps%20course%20category&image_size=square'
  }
];

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('frontend');
  const userInterests = ['前端开发', '计算机科学'];

  // 根据用户兴趣过滤课程
  const recommendedCourses = courses.filter(course => 
    userInterests.includes(course.category)
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* 平台介绍部分 */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                欢迎来到在线学习平台
              </h1>
              <p className="text-xl mb-8">
                我们提供高质量的技术课程，帮助您掌握最新的编程技能，
                开启您的技术职业生涯。
              </p>
              <button className="bg-white text-blue-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300">
                开始学习
              </button>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Online%20learning%20platform%20with%20students%20studying%20technology&image_size=landscape_16_9" 
                alt="在线学习平台" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 课程体系概览 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">
            课程体系概览
          </h2>
          
          {/* 分类选项卡 */}
          <div className="flex flex-wrap justify-center mb-10 gap-4">
            {courseCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition duration-300 ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>

          {/* 分类详情 */}
          <div className="bg-gray-50 rounded-xl p-8 shadow-sm">
            {courseCategories.map(category => (
              <div 
                key={category.id}
                className={`${activeCategory === category.id ? 'block' : 'hidden'}`}
              >
                <div className="flex flex-col md:flex-row items-center">
                  <div className="md:w-1/3 mb-6 md:mb-0">
                    <img 
                      src={category.image} 
                      alt={category.title} 
                      className="rounded-lg shadow-md w-full"
                    />
                  </div>
                  <div className="md:w-2/3 md:pl-8">
                    <h3 className="text-2xl font-bold mb-4 text-gray-800">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {category.description}
                    </p>
                    <div className="flex items-center text-blue-600 font-medium">
                      <span className="mr-2">📚</span>
                      <span>{category.courses} 门课程</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 推荐课程部分 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">
            推荐课程
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedCourses.map(course => (
              <div key={course.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition duration-300">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      course.level === '初级' ? 'bg-green-100 text-green-800' :
                      course.level === '中级' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {course.level}
                    </span>
                    <span className="ml-auto text-sm text-gray-500">
                      ⭐ {course.rating}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {course.description}
                  </p>
                  <button className="w-full bg-blue-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                    查看详情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 最新活动部分 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">
            最新活动
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map(event => (
              <div key={event.id} className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover transition duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3 text-gray-500 text-sm">
                    <span className="mr-2">📅</span>
                    <span>{event.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {event.description}
                  </p>
                  <button className="w-full bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition duration-300">
                    了解更多
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;