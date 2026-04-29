import React from 'react';

const DataAnalysisTech: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">数据分析技术</h1>
      
      {/* 技术概览 */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-700">技术概览</h2>
        <p className="text-gray-600 mb-6">
          数据分析技术是现代商业决策的核心驱动力，它涵盖了从数据收集、处理、分析到可视化的完整流程。
          本页面将为您介绍数据分析领域的核心技术栈和应用场景。
        </p>
      </section>

      {/* 核心技术 */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">核心技术栈</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Python 生态 */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Python 生态系统</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <div>
                  <strong>NumPy</strong>: 科学计算的基础库，提供多维数组和矩阵运算
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <div>
                  <strong>Pandas</strong>: 数据分析和处理的核心库，提供DataFrame数据结构
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <div>
                  <strong>Matplotlib/Seaborn</strong>: 数据可视化库，创建各种图表
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <div>
                  <strong>Scikit-learn</strong>: 机器学习库，提供各种算法和工具
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <div>
                  <strong>TensorFlow/PyTorch</strong>: 深度学习框架
                </div>
              </li>
            </ul>
          </div>

          {/* 数据处理 */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-green-600">数据处理技术</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <div>
                  <strong>SQL</strong>: 结构化查询语言，用于数据库操作
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <div>
                  <strong>NoSQL</strong>: 非关系型数据库，如MongoDB、Redis
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <div>
                  <strong>Spark</strong>: 大数据处理框架
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <div>
                  <strong>Hadoop</strong>: 分布式存储和计算框架
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <div>
                  <strong>ETL工具</strong>: 数据提取、转换和加载工具
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 数据可视化 */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">数据可视化技术</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-bold mb-3 text-purple-600">基础可视化</h3>
            <p className="text-gray-600">
              使用Matplotlib、Seaborn等库创建基础图表，如折线图、柱状图、饼图等
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-bold mb-3 text-purple-600">交互式可视化</h3>
            <p className="text-gray-600">
              使用Plotly、Bokeh等库创建交互式图表，支持用户交互和探索
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-bold mb-3 text-purple-600">仪表盘</h3>
            <p className="text-gray-600">
              使用Dash、Streamlit等库创建数据仪表盘，整合多种数据可视化
            </p>
          </div>
        </div>
      </section>

      {/* 机器学习 */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">机器学习技术</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-yellow-600">监督学习</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <div>
                  <strong>回归</strong>: 预测连续值，如线性回归、决策树回归
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <div>
                  <strong>分类</strong>: 预测离散值，如逻辑回归、随机森林、SVM
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-yellow-600">无监督学习</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <div>
                  <strong>聚类</strong>: 如K-means、层次聚类
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <div>
                  <strong>降维</strong>: 如PCA、t-SNE
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 应用场景 */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">应用场景</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="text-lg font-bold mb-3">金融分析</h3>
            <p className="text-gray-600">
              风险评估、欺诈检测、投资组合优化、市场预测
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl mb-3">🛒</div>
            <h3 className="text-lg font-bold mb-3">电商分析</h3>
            <p className="text-gray-600">
              用户行为分析、推荐系统、库存管理、销售预测
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl mb-3">🏢</div>
            <h3 className="text-lg font-bold mb-3">商务智能</h3>
            <p className="text-gray-600">
              业务绩效分析、市场趋势分析、客户细分、决策支持
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl mb-3">🏥</div>
            <h3 className="text-lg font-bold mb-3">医疗健康</h3>
            <p className="text-gray-600">
              疾病预测、医疗资源优化、患者风险评估
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="text-lg font-bold mb-3">市场营销</h3>
            <p className="text-gray-600">
              广告效果分析、用户画像、营销活动优化
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl mb-3">🌐</div>
            <h3 className="text-lg font-bold mb-3">社交媒体</h3>
            <p className="text-gray-600">
              舆情分析、用户情感分析、趋势预测
            </p>
          </div>
        </div>
      </section>

      {/* 学习路径 */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-700">学习路径</h2>
        
        <div className="bg-white rounded-xl p-8 shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1 text-center p-4">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 text-xl font-bold">1</span>
              </div>
              <h4 className="font-bold text-gray-800">Python基础</h4>
              <p className="text-gray-600 text-sm">掌握Python核心语法和数据结构</p>
            </div>
            <div className="hidden md:block text-3xl text-gray-400">→</div>
            <div className="flex-1 text-center p-4">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 text-xl font-bold">2</span>
              </div>
              <h4 className="font-bold text-gray-800">数据分析工具</h4>
              <p className="text-gray-600 text-sm">学习NumPy、Pandas等核心库</p>
            </div>
            <div className="hidden md:block text-3xl text-gray-400">→</div>
            <div className="flex-1 text-center p-4">
              <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-yellow-600 text-xl font-bold">3</span>
              </div>
              <h4 className="font-bold text-gray-800">数据可视化</h4>
              <p className="text-gray-600 text-sm">掌握Matplotlib、Seaborn等库</p>
            </div>
            <div className="hidden md:block text-3xl text-gray-400">→</div>
            <div className="flex-1 text-center p-4">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 text-xl font-bold">4</span>
              </div>
              <h4 className="font-bold text-gray-800">机器学习</h4>
              <p className="text-gray-600 text-sm">学习Scikit-learn等机器学习库</p>
            </div>
            <div className="hidden md:block text-3xl text-gray-400">→</div>
            <div className="flex-1 text-center p-4">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-red-600 text-xl font-bold">5</span>
              </div>
              <h4 className="font-bold text-gray-800">实战项目</h4>
              <p className="text-gray-600 text-sm">完成实际数据分析项目</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataAnalysisTech;