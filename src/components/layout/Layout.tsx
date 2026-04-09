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
          <h1 className="text-2xl font-bold text-blue-600">React App</h1>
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
                  课程中心
                </Link>
              </li>
              <li>
                <Link
                  to="/exercises"
                  className={`${location.pathname === '/exercises' || location.pathname.startsWith('/exercises/') ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  练习模块
                </Link>
              </li>
              <li>
                <Link
                  to="/assessments"
                  className={`${location.pathname === '/assessments' || location.pathname.startsWith('/assessments/') ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  测评系统
                </Link>
              </li>
              <li>
                <Link
                  to="/assessment-results"
                  className={`${location.pathname === '/assessment-results' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  成绩管理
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
                  to="/about"
                  className={`${location.pathname === '/about' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  关于
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className={`${location.pathname === '/contact' ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  联系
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
          <p>&copy; {new Date().getFullYear()} React App. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;