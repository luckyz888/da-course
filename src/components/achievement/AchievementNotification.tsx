import React, { useState, useEffect } from 'react';
import { useAchievements } from '../../contexts/AchievementContext';

interface AchievementNotificationProps {
  className?: string;
}

const AchievementNotification: React.FC<AchievementNotificationProps> = ({ className = '' }) => {
  const { userAchievements } = useAchievements();
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
    points: number;
  }>>([]);
  const [show, setShow] = useState(false);

  // 监听用户成就变化，触发通知
  useEffect(() => {
    if (userAchievements.length > 0) {
      // 可以在这里添加逻辑，检查新解锁的成就并显示通知
    }
  }, [userAchievements]);

  useEffect(() => {
    // 模拟成就解锁通知
    const mockAchievement = {
      id: '2',
      title: '完成第一门课程',
      description: '完成你的第一门课程',
      icon: 'course',
      points: 50
    };

    // 模拟延迟显示通知
    const timer = setTimeout(() => {
      setNotifications([mockAchievement]);
      setShow(true);

      // 3秒后自动隐藏
      setTimeout(() => {
        setShow(false);
      }, 3000);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!show || notifications.length === 0) return null;

  const notification = notifications[0];

  return (
    <div className={`fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 z-50 transform transition-transform duration-300 ease-in-out translate-y-0 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="bg-yellow-100 p-3 rounded-full">
          <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="font-medium text-gray-800">成就解锁！</h3>
          <p className="text-sm text-gray-600">{notification.title}</p>
          <p className="text-xs text-gray-500">+{notification.points} 积分</p>
        </div>
      </div>
    </div>
  );
};

export default AchievementNotification;