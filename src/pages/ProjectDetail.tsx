import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Target, CheckCircle, Play, FileCode } from 'lucide-react';
import { getProjectById } from '../data/projects';
import CodeEditor from '../components/editor/CodeEditor';
import AICoach from '../components/ai/AICoach';
import { getProjectProgress, saveProjectProgress, saveTaskProgress } from '../services/storage';
import { generateDataset } from '../services/pyodide';

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const project = getProjectById(projectId || '');
  
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);
  const [progress, setProgress] = useState(getProjectProgress(projectId || ''));
  const [isGeneratingData, setIsGeneratingData] = useState(false);
  const [showCoach, setShowCoach] = useState(false);

  useEffect(() => {
    const savedProgress = getProjectProgress(projectId || '');
    setProgress(savedProgress);
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">项目不存在</p>
      </div>
    );
  }

  const currentTask = project.tasks[activeTaskIndex];

  const handleCodeChange = (code: string) => {
    saveProjectProgress(project.id, { code });
    setProgress(prev => ({ ...prev, code }));
  };

  const handleTaskComplete = () => {
    saveTaskProgress(project.id, currentTask.id, true);
    setProgress(prev => ({
      ...prev,
      tasks: { ...prev.tasks, [currentTask.id]: true }
    }));
  };

  const handleGenerateData = async () => {
    setIsGeneratingData(true);
    await generateDataset(project.id);
    setIsGeneratingData(false);
  };

  const completedTasks = Object.values(progress.tasks).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="h-screen flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-gray-800 border-b border-gray-700">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/training')}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-semibold">{project.title}</h1>
              <p className="text-sm text-gray-400">{project.category} · {project.difficulty}</p>
            </div>
          </div>
          <button
            onClick={() => setShowCoach(!showCoach)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showCoach ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {showCoach ? '隐藏AI陪练' : '显示AI陪练'}
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-80 bg-gray-800 border-r border-gray-700 overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">{project.estimatedTime}</span>
              </div>
              
              <h3 className="text-sm font-semibold text-gray-300 mb-2">学习目标</h3>
              <ul className="space-y-2 mb-6">
                {project.objectives.map((obj, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-400">
                    <Target className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    {obj}
                  </li>
                ))}
              </ul>

              <h3 className="text-sm font-semibold text-gray-300 mb-3">任务清单</h3>
              <div className="space-y-2">
                {project.tasks.map((task, index) => {
                  const isCompleted = progress.tasks[task.id];
                  const isActive = index === activeTaskIndex;
                  return (
                    <button
                      key={task.id}
                      onClick={() => setActiveTaskIndex(index)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        isActive 
                          ? 'bg-blue-600 text-white' 
                          : isCompleted 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isCompleted && <CheckCircle className="w-4 h-4" />}
                        <span>{index + 1}. {task.title}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <button
                  onClick={handleGenerateData}
                  disabled={isGeneratingData}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 rounded-lg text-sm font-medium transition-colors"
                >
                  <FileCode className="w-4 h-4" />
                  {isGeneratingData ? '生成数据中...' : '生成数据集'}
                </button>
              </div>

              <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">学习进度</span>
                  <span className="text-blue-400">{completedTasks}/{project.tasks.length}</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${(completedTasks / project.tasks.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="p-4 bg-gray-800 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{currentTask.title}</h2>
                  <p className="text-sm text-gray-400 mt-1">{currentTask.description}</p>
                </div>
                <button
                  onClick={handleTaskComplete}
                  disabled={progress.tasks[currentTask.id]}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    progress.tasks[currentTask.id]
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-500 text-white'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  {progress.tasks[currentTask.id] ? '已完成' : '标记完成'}
                </button>
              </div>
              
              {currentTask.hints.length > 0 && (
                <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">💡 提示</h4>
                  <ul className="space-y-1">
                    {currentTask.hints.map((hint, index) => (
                      <li key={index} className="text-sm text-gray-400">• {hint}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex-1 p-4">
              <CodeEditor 
                initialCode={progress.code || project.templateCode}
                projectId={project.id}
                onCodeChange={handleCodeChange}
              />
            </div>
          </div>

          {showCoach && (
            <div className="w-80 border-l border-gray-700">
              <AICoach 
                projectId={project.id} 
                taskId={currentTask.id}
                currentCode={progress.code}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}