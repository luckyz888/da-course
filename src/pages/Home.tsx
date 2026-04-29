import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// 模拟课程数据
const courses = [
  {
    id: 1,
    title: 'Python 数据分析入门',
    description: '从零开始学习 Python 数据分析，掌握 Pandas、NumPy 等核心工具',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover%20with%20charts%20and%20code&image_size=square',
    level: '初级',
    category: '数据分析',
    rating: 4.9
  },
  {
    id: 2,
    title: 'Python 数据可视化',
    description: '学习使用 Matplotlib、Seaborn 和 Plotly 创建专业的数据可视化图表',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20visualization%20course%20with%20charts%20and%20graphs&image_size=square',
    level: '中级',
    category: '数据分析',
    rating: 4.8
  },
  {
    id: 3,
    title: '商务数据分析实战',
    description: '针对商务数据分析与应用专业，学习实际商务场景中的数据分析方法',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Business%20data%20analysis%20course%20professional%20business%20charts&image_size=square',
    level: '中级',
    category: '商务分析',
    rating: 4.9
  },
  {
    id: 4,
    title: 'React 基础入门',
    description: '学习 React 的核心概念和基本组件开发',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20programming%20course%20cover%20with%20modern%20design&image_size=square',
    level: '初级',
    category: '前端开发',
    rating: 4.8
  },
  {
    id: 5,
    title: 'TypeScript 高级编程',
    description: '掌握 TypeScript 的高级特性和最佳实践',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20advanced%20programming%20course%20cover&image_size=square',
    level: '高级',
    category: '前端开发',
    rating: 4.9
  },
  {
    id: 6,
    title: 'Node.js 后端开发',
    description: '学习 Node.js 构建高性能后端服务',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20backend%20development%20course%20cover&image_size=square',
    level: '中级',
    category: '后端开发',
    rating: 4.7
  },
  {
    id: 7,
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
    id: 'data-analysis',
    title: '数据分析',
    description: '包括 Python、Pandas、NumPy、数据可视化等数据分析技术',
    courses: 32,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Data%20analysis%20course%20category%20with%20Python%20and%20charts&image_size=square'
  },
  {
    id: 'business-analysis',
    title: '商务分析',
    description: '针对商务数据分析与应用专业，学习实际商务场景中的数据分析方法',
    courses: 25,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Business%20data%20analysis%20course%20category%20professional%20business%20reports&image_size=square'
  },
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
  const [activeCategory, setActiveCategory] = useState<string>('data-analysis');
  const userInterests = ['数据分析', '商务分析'];

  // 根据用户兴趣过滤课程
  const recommendedCourses = courses.filter(course => 
    userInterests.includes(course.category)
  );

  // Python 课程数据
  const pythonCourses = courses.filter(course => 
    course.category === '数据分析' || course.category === '商务分析'
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* 平台介绍部分 */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight text-white drop-shadow-lg bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
              欢迎来到Python数据分析在线教育平台
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              我们提供专业的Python数据分析课程，帮助您掌握数据分析核心技能，
              成为数据驱动决策的专业人才。
            </p>
            <button className="bg-white text-blue-600 font-medium px-8 py-4 rounded-lg hover:bg-gray-100 transition duration-300 text-lg">
              开始学习
            </button>
          </div>
        </div>
      </section>

      {/* 实战训练营入口 */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2">
                  <div className="text-6xl mb-4">🚀</div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                    Pandas数据分析实战训练营
                  </h2>
                  <p className="text-gray-600 mb-6">
                    通过10个梯度项目，从零基础到精通Python数据分析。配合AI陪练，让学习更高效。掌握MECE原则、漏斗分析、AARRR模型等思维模型，学会用数据驱动决策。
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>10个梯度项目，循序渐进</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      <span>AI陪练实时指导</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                      <span>思维模型系统学习</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      <span>实战案例深度分析</span>
                    </li>
                  </ul>
                  <Link 
                    to="/training"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium px-6 py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition duration-300"
                  >
                    <span>立即开始学习</span>
                    <span>→</span>
                  </Link>
                </div>
                <div className="md:w-1/2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold text-green-600">10</div>
                      <div className="text-sm text-gray-600">梯度项目</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold text-blue-600">5</div>
                      <div className="text-sm text-gray-600">思维模型</div>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold text-purple-600">8</div>
                      <div className="text-sm text-gray-600">辨析题目</div>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold text-orange-600">∞</div>
                      <div className="text-sm text-gray-600">AI陪练</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Python 课程学习专区 */}
      <section className="py-16 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">
            Python 数据分析学习专区
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            专为商务数据分析与应用专业学生打造，从入门到精通，掌握Python数据分析核心技能
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300">
              <div className="text-4xl mb-4">🐍</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Python 基础</h3>
              <p className="text-gray-600 mb-4">
                学习 Python 编程基础，掌握核心语法和数据结构，为数据分析打下坚实基础
              </p>
              <div className="flex items-center text-emerald-600 font-medium">
                <span className="mr-2">📚</span>
                <span>12 个课程</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">数据分析工具</h3>
              <p className="text-gray-600 mb-4">
                掌握 Pandas、NumPy、Matplotlib 等核心数据分析工具，进行数据处理和可视化
              </p>
              <div className="flex items-center text-emerald-600 font-medium">
                <span className="mr-2">📚</span>
                <span>18 个课程</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">商务应用实战</h3>
              <p className="text-gray-600 mb-4">
                将数据分析应用于实际商务场景，解决真实商业问题，提升专业能力
              </p>
              <div className="flex items-center text-emerald-600 font-medium">
                <span className="mr-2">📚</span>
                <span>25 个课程</span>
              </div>
            </div>
          </div>

          {/* Python 课程展示 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pythonCourses.map(course => (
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
                  <button className="w-full bg-emerald-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 transition duration-300">
                    开始学习
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 数据分析技术展示 */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">
            数据分析技术栈
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            从基础工具到高级技术，全面掌握数据分析所需的核心技术栈，成为专业的数据分析师
          </p>
          
          {/* 核心技术卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              <div className="text-5xl mb-4">🐍</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Python</h3>
              <p className="text-gray-600 mb-4">
                数据分析的核心编程语言，拥有强大的数据分析生态系统
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">NumPy</span>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Pandas</span>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">SciPy</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">数据可视化</h3>
              <p className="text-gray-600 mb-4">
                将数据转化为直观图表，发现数据背后的故事
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Matplotlib</span>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Seaborn</span>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Plotly</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">机器学习</h3>
              <p className="text-gray-600 mb-4">
                使用机器学习算法进行数据预测和分析
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Scikit-learn</span>
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">TensorFlow</span>
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">PyTorch</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              <div className="text-5xl mb-4">🗄️</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">数据存储</h3>
              <p className="text-gray-600 mb-4">
                掌握数据库和大数据处理技术
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">SQL</span>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">MongoDB</span>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">Spark</span>
              </div>
            </div>
          </div>

          {/* 学习路径 */}
          <div className="bg-white rounded-xl p-8 shadow-md mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
              数据分析学习路径
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex-1 text-center p-4">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 text-xl font-bold">1</span>
                </div>
                <h4 className="font-bold text-gray-800">基础入门</h4>
                <p className="text-gray-600 text-sm">学习 Python 基础和数据分析入门</p>
              </div>
              <div className="hidden md:block text-3xl text-gray-400">→</div>
              <div className="flex-1 text-center p-4">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl font-bold">2</span>
                </div>
                <h4 className="font-bold text-gray-800">工具掌握</h4>
                <p className="text-gray-600 text-sm">掌握数据分析核心工具</p>
              </div>
              <div className="hidden md:block text-3xl text-gray-400">→</div>
              <div className="flex-1 text-center p-4">
                <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <span className="text-yellow-600 text-xl font-bold">3</span>
                </div>
                <h4 className="font-bold text-gray-800">实践应用</h4>
                <p className="text-gray-600 text-sm">实际项目案例实践</p>
              </div>
              <div className="hidden md:block text-3xl text-gray-400">→</div>
              <div className="flex-1 text-center p-4">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <span className="text-purple-600 text-xl font-bold">4</span>
                </div>
                <h4 className="font-bold text-gray-800">高级进阶</h4>
                <p className="text-gray-600 text-sm">机器学习和高级分析</p>
              </div>
            </div>
          </div>

          {/* 应用场景 */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
              数据分析应用场景
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl mb-4">💰</div>
                <h4 className="text-lg font-bold mb-3 text-gray-800">金融分析</h4>
                <p className="text-gray-600 text-sm">
                  股票预测、风险评估、投资组合优化、财务数据分析
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl mb-4">🛒</div>
                <h4 className="text-lg font-bold mb-3 text-gray-800">电商分析</h4>
                <p className="text-gray-600 text-sm">
                  用户行为分析、推荐系统、销售预测、库存管理优化
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl mb-4">🏥</div>
                <h4 className="text-lg font-bold mb-3 text-gray-800">医疗健康</h4>
                <p className="text-gray-600 text-sm">
                  疾病预测、医疗数据分析、患者风险评估、药物研发
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl mb-4">🏢</div>
                <h4 className="text-lg font-bold mb-3 text-gray-800">商务智能</h4>
                <p className="text-gray-600 text-sm">
                  业务数据分析、市场趋势分析、客户细分、营销策略优化
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl mb-4">📈</div>
                <h4 className="text-lg font-bold mb-3 text-gray-800">市场营销</h4>
                <p className="text-gray-600 text-sm">
                  广告效果分析、用户画像构建、营销活动优化、转化率提升
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl mb-4">🌐</div>
                <h4 className="text-lg font-bold mb-3 text-gray-800">社交媒体</h4>
                <p className="text-gray-600 text-sm">
                  社交网络分析、舆情监控、用户情感分析、趋势预测
                </p>
              </div>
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