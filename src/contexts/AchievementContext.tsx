import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  earned_at?: string;
}

interface UserProgress {
  content_id: string;
  completed: boolean;
  progress_percentage: number;
  last_accessed: string;
}

interface CourseProgress {
  course_id: string;
  progress_percentage: number;
  enrolled_at: string;
  completed_at?: string;
}

export interface LeaderboardEntry {
  user_id: string;
  user_email: string;
  total_points: number;
  rank: number;
}

interface AchievementContextType {
  achievements: Achievement[];
  userAchievements: Achievement[];
  userProgress: UserProgress[];
  courseProgress: CourseProgress[];
  leaderboard: LeaderboardEntry[];
  loading: boolean;
  checkAchievements: () => Promise<void>;
  updateProgress: (contentId: string, progress: number, completed: boolean) => Promise<void>;
  getCourseProgress: (courseId: string) => Promise<number>;
}

const AchievementContext = createContext<AchievementContextType | undefined>(undefined);

export const useAchievements = () => {
  const context = useContext(AchievementContext);
  if (!context) {
    throw new Error('useAchievements must be used within an AchievementProvider');
  }
  return context;
};

interface AchievementProviderProps {
  children: ReactNode;
}

export const AchievementProvider: React.FC<AchievementProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userAchievements, setUserAchievements] = useState<Achievement[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);

  // 模拟获取所有成就
  const fetchAchievements = async () => {
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      setAchievements([
        { id: '1', title: '首次登录', description: '完成首次登录', icon: 'login', points: 10 },
        { id: '2', title: '完成第一门课程', description: '完成你的第一门课程', icon: 'course', points: 50 },
        { id: '3', title: '连续学习7天', description: '连续学习7天', icon: 'streak', points: 30 },
        { id: '4', title: '提交10次练习', description: '提交10次练习', icon: 'exercise', points: 20 },
        { id: '5', title: '通过5次测评', description: '通过5次测评', icon: 'assessment', points: 40 }
      ]);
      setLoading(false);
    }, 500);
  };

  // 模拟获取用户成就
  const fetchUserAchievements = async () => {
    if (!user) return;
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      setUserAchievements([
        { id: '1', title: '首次登录', description: '完成首次登录', icon: 'login', points: 10, earned_at: new Date().toISOString() }
      ]);
      setLoading(false);
    }, 500);
  };

  // 模拟获取用户学习进度
  const fetchUserProgress = async () => {
    if (!user) return;
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      setUserProgress([
        { content_id: '1', completed: true, progress_percentage: 100, last_accessed: new Date().toISOString() },
        { content_id: '2', completed: false, progress_percentage: 50, last_accessed: new Date().toISOString() }
      ]);
      setLoading(false);
    }, 500);
  };

  // 模拟获取课程进度
  const fetchCourseProgress = async () => {
    if (!user) return;
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      setCourseProgress([
        { course_id: '1', progress_percentage: 30, enrolled_at: new Date().toISOString() }
      ]);
      setLoading(false);
    }, 500);
  };

  // 模拟获取排行榜
  const fetchLeaderboard = async () => {
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      setLeaderboard([
        { user_id: '1', user_email: 'user1@example.com', total_points: 150, rank: 1 },
        { user_id: '2', user_email: 'user2@example.com', total_points: 120, rank: 2 },
        { user_id: '3', user_email: 'user3@example.com', total_points: 90, rank: 3 },
        { user_id: '4', user_email: 'user4@example.com', total_points: 70, rank: 4 },
        { user_id: '5', user_email: 'user5@example.com', total_points: 50, rank: 5 }
      ]);
      setLoading(false);
    }, 500);
  };

  // 检查并解锁成就
  const checkAchievements = async () => {
    if (!user) return;
    setLoading(true);
    // 模拟成就检查逻辑
    setTimeout(() => {
      // 这里可以添加实际的成就检查逻辑
      setLoading(false);
    }, 500);
  };

  // 更新学习进度
  const updateProgress = async (contentId: string, progress: number, completed: boolean) => {
    if (!user) return;
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      setUserProgress(prev => {
        const existingIndex = prev.findIndex(item => item.content_id === contentId);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            progress_percentage: progress,
            completed,
            last_accessed: new Date().toISOString()
          };
          return updated;
        } else {
          return [...prev, {
            content_id: contentId,
            progress_percentage: progress,
            completed,
            last_accessed: new Date().toISOString()
          }];
        }
      });
      setLoading(false);
    }, 300);
  };

  // 获取课程进度
  const getCourseProgress = async (courseId: string) => {
    if (!user) return 0;
    const course = courseProgress.find(c => c.course_id === courseId);
    return course ? course.progress_percentage : 0;
  };

  // 当用户变化时，重新获取数据
  useEffect(() => {
    fetchAchievements();
    if (user) {
      fetchUserAchievements();
      fetchUserProgress();
      fetchCourseProgress();
      fetchLeaderboard();
      checkAchievements();
    }
  }, [user]);

  return (
    <AchievementContext.Provider
      value={{
        achievements,
        userAchievements,
        userProgress,
        courseProgress,
        leaderboard,
        loading,
        checkAchievements,
        updateProgress,
        getCourseProgress
      }}
    >
      {children}
    </AchievementContext.Provider>
  );
};