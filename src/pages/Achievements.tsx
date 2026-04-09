import React from 'react';
import { useAchievements } from '../contexts/AchievementContext';
import AchievementBadge from '../components/achievement/AchievementBadge';
import LearningProgress from '../components/achievement/LearningProgress';
import Leaderboard from '../components/achievement/Leaderboard';
import AchievementNotification from '../components/achievement/AchievementNotification';

const Achievements: React.FC = () => {
  const { achievements, userAchievements, courseProgress, leaderboard, loading } = useAchievements();

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  const earnedAchievementIds = new Set(userAchievements.map(a => a.id));

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8">成就系统</h1>
      
      {/* 学习进度概览 */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">学习进度</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseProgress.map(course => (
            <div key={course.course_id} className="bg-white rounded-lg shadow p-4">
              <h3 className="font-medium text-gray-800 mb-2">课程 {course.course_id}</h3>
              <LearningProgress progress={course.progress_percentage} />
            </div>
          ))}
        </div>
      </div>

      {/* 成就徽章 */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">成就徽章</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map(achievement => (
            <AchievementBadge 
              key={achievement.id} 
              achievement={achievement} 
              earned={earnedAchievementIds.has(achievement.id)} 
            />
          ))}
        </div>
      </div>

      {/* 排行榜 */}
      <div className="mb-10">
        <Leaderboard entries={leaderboard} />
      </div>

      {/* 成就通知 */}
      <AchievementNotification />
    </div>
  );
};

export default Achievements;