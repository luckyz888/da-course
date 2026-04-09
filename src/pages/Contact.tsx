import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">联系我们</h2>
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">联系方式</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600 mb-4">
              如果您有任何问题或建议，欢迎通过以下方式联系我们：
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="font-medium w-20">邮箱：</span>
                <span>contact@example.com</span>
              </li>
              <li className="flex items-start">
                <span className="font-medium w-20">电话：</span>
                <span>123-456-7890</span>
              </li>
              <li className="flex items-start">
                <span className="font-medium w-20">地址：</span>
                <span>北京市朝阳区某某大厦</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-700">发送消息</h4>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">姓名</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入您的姓名"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">邮箱</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入您的邮箱"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">消息</label>
                <textarea
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="请输入您的消息"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                发送
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;