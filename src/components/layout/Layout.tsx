import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Python数据分析在线教育平台</h1>
          <nav>
            <ul className="flex space-x-6">
              <li>
                <Link
                  to="/"
                  className={`${location.pathname === '/' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  首页
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className={`${location.pathname === '/courses' || location.pathname.startsWith('/courses/') ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  课程
                </Link>
              </li>
              <li>
                <Link
                  to="/exercises"
                  className={`${location.pathname === '/exercises' || location.pathname.startsWith('/exercises/') ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  练习
                </Link>
              </li>
              <li>
                <Link
                  to="/assessments"
                  className={`${location.pathname === '/assessments' || location.pathname.startsWith('/assessments/') ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  测评
                </Link>
              </li>
<li>
                <Link
                  to="/achievements"
                  className={`${location.pathname === '/achievements' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  成就系统
                </Link>
              </li>
              <li>
                <Link
                  to="/training"
                  className={`${location.pathname === '/training' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  实战训练营
                </Link>
              </li>
              <li>
                <Link
                  to="/data-analysis-tech"
                  className={`${location.pathname === '/data-analysis-tech' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  数据分析技术
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className={`${location.pathname === '/login' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  登录
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className={`${location.pathname === '/register' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  注册
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Python数据分析在线教育平台. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;