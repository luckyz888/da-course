import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Star, ChevronRight, CheckCircle, Code, Brain } from 'lucide-react';
import { projects } from '../data/projects';
import { thinkingModels } from '../data/cognitiveModule';
import { getProjectProgress, getCompletedProjectsCount, formatTime, getProgress } from '../services/storage';

export default function TrainingCamp() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'projects' | 'cognitive'>('projects');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');

  const completedCount = getCompletedProjectsCount();
  const progress = getProgress();

  const filteredProjects = filterDifficulty === 'all' 
    ? projects 
    : projects.filter(p => p.difficulty === filterDifficulty);

  const difficulties = ['all', '入门', '基础', '进阶', '高级'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            <Code className="w-4 h-4" />
            Pandas数据分析实战训练营
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            从零基础到精通
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            通过10个梯度项目，系统掌握Python数据分析技能。配合AI陪练，让学习更高效。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">{completedCount}</p>
                <p className="text-gray-500">已完成项目</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">{formatTime(progress.totalTimeSpent)}</p>
                <p className="text-gray-500">学习时长</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">{progress.completedModels.length}</p>
                <p className="text-gray-500">思维模型</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setActiveTab('cognitive')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'cognitive' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Brain className="w-4 h-4" />
                第一天：认知模块
              </span>
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'projects' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <BookOpen className="w-4 h-4" />
                10个梯度项目
              </span>
            </button>
          </div>

          {activeTab === 'cognitive' && (
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">思维模型学习</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {thinkingModels.map((model) => {
                  const isCompleted = progress.completedModels.includes(model.id);
                  return (
                    <div
                      key={model.id}
                      onClick={() => navigate(`/training/cognitive/${model.id}`)}
                      className={`p-5 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                        isCompleted 
                          ? 'border-green-200 bg-green-50' 
                          : 'border-gray-200 bg-gray-50 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-gray-800">{model.title}</h4>
                        {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{model.description}</p>
                      <div className="mt-3 flex items-center text-blue-600 text-sm">
                        <span>开始学习</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-6">
                {difficulties.map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setFilterDifficulty(diff)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      filterDifficulty === diff
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {diff === 'all' ? '全部' : diff}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {filteredProjects.map((project, index) => {
                  const projectProgress = getProjectProgress(project.id);
                  const taskCompleted = Object.values(projectProgress.tasks).filter(Boolean).length;
                  const taskTotal = project.tasks.length;
                  const progressPercent = (taskCompleted / taskTotal) * 100;

                  return (
                    <div
                      key={project.id}
                      onClick={() => navigate(`/training/project/${project.id}`)}
                      className="p-5 rounded-xl border border-gray-200 bg-white hover:shadow-md cursor-pointer transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                          style={{
                            background: index < 2 ? 'linear-gradient(135deg, #10B981, #059669)' :
                              index < 4 ? 'linear-gradient(135deg, #3B82F6, #2563EB)' :
                              index < 7 ? 'linear-gradient(135deg, #F59E0B, #D97706)' :
                              'linear-gradient(135deg, #8B5CF6, #7C3AED)'
                          }}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                              {project.title}
                            </h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              project.difficulty === '入门' ? 'bg-green-100 text-green-700' :
                              project.difficulty === '基础' ? 'bg-blue-100 text-blue-700' :
                              project.difficulty === '进阶' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {project.difficulty}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {project.estimatedTime}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-500" />
                              {project.category}
                            </span>
                          </div>
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-500">学习进度</span>
                              <span className="text-blue-600 font-medium">{taskCompleted}/{taskTotal} 任务</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all"
                                style={{ width: `${progressPercent}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}