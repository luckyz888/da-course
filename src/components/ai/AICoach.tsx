import React, { useState, useCallback } from 'react';
import { MessageSquare, Send, Lightbulb, Bug, HelpCircle } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AICoachProps {
  projectId?: string;
  taskId?: string;
  currentCode?: string;
}

export default function AICoach({ projectId, taskId, currentCode }: AICoachProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '你好！我是你的Python数据分析教练。有什么问题可以问我。记住：\n1. 不要直接要完整代码\n2. 先思考，再提问\n3. 错误时，先告诉我你认为哪里错了',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);

  const generateAIResponse = useCallback((userMessage: string): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const responses = [
          '很好的问题！让我给你一些思路。首先，你需要理解这个问题的核心是什么。数据分析的关键在于分解问题，找出关键变量。',
          '我看到你遇到了挑战。记住，在编程中，错误是学习的机会。你能先告诉我你尝试了什么吗？',
          '让我给你一个提示：先检查数据的基本结构，确保你理解数据的含义和格式。',
          '思考一下：这个问题的核心指标是什么？你需要计算什么？如何验证你的结果是否正确？',
          '很好的尝试！但你有没有考虑过另一种方法？数据分析往往有多种路径可以到达目标。',
          '代码报错通常有几种原因：语法错误、数据类型不匹配、或者逻辑问题。你检查过这几个方面吗？',
          '记住MECE原则：确保你的分析维度相互独立、完全穷尽。这会帮助你系统化地解决问题。',
          '在数据分析中，可视化是很好的工具。试着把数据画出来，往往能发现肉眼看不到的模式。',
          '你卡住了？那先回答我一个问题：你认为问题出在哪里？漏掉了什么？',
          '数据分析不是一次性的工作，而是一个迭代的过程。不要害怕修改你的方法。'
        ];
        
        const errorKeywords = ['error', '报错', 'bug', '错误', 'failed', 'crash'];
        const stuckKeywords = ['卡住', '不知道', '不会', '怎么办'];
        const codeHelpKeywords = ['代码', 'code', '编写', '怎么写'];
        
        let response: string;
        
        if (errorKeywords.some(k => userMessage.toLowerCase().includes(k))) {
          response = '代码报错了？先仔细阅读错误信息，它通常会告诉你哪里出了问题。然后检查：1) 语法是否正确 2) 数据类型是否匹配 3) 变量是否已定义。如果你还是找不到问题，把错误信息告诉我。';
        } else if (stuckKeywords.some(k => userMessage.toLowerCase().includes(k))) {
          response = '你卡住了？那先回答我：你目前理解了什么？你尝试过什么方法？哪里让你困惑？';
        } else if (codeHelpKeywords.some(k => userMessage.toLowerCase().includes(k))) {
          response = '关于代码，我不能直接给你完整的可运行代码。但我可以给你思路和关键代码片段。你具体想实现什么功能？';
        } else {
          response = responses[Math.floor(Math.random() * responses.length)];
        }
        
        resolve(response);
      }, 1000 + Math.random() * 1000);
    });
  }, []);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setShowQuickActions(false);
    setIsLoading(true);

    const aiResponse = await generateAIResponse(inputValue);
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleQuickAction = (action: string) => {
    setInputValue(action);
    setShowQuickActions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <MessageSquare size={20} />
        <span className="font-semibold">AI陪练教练</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div 
            key={message.id} 
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {message.role === 'user' ? 'U' : 'AI'}
            </div>
            <div className={`max-w-[75%] px-4 py-2 rounded-2xl ${
              message.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-sm' 
                : 'bg-gray-100 text-gray-800 rounded-tl-sm'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <p className={`text-xs mt-1 ${
                message.role === 'user' ? 'text-blue-200' : 'text-gray-500'
              }`}>
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
              AI
            </div>
            <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-tl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {showQuickActions && messages.length === 1 && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-2">快速提问：</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleQuickAction('代码报错了，怎么调试？')}
              className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-xs hover:bg-red-100 transition-colors"
            >
              <Bug size={12} />
              代码报错
            </button>
            <button
              onClick={() => handleQuickAction('给我一个思路点拨')}
              className="flex items-center gap-1 px-3 py-1.5 bg-yellow-50 text-yellow-600 rounded-full text-xs hover:bg-yellow-100 transition-colors"
            >
              <Lightbulb size={12} />
              思路点拨
            </button>
            <button
              onClick={() => handleQuickAction('我卡住了，不知道下一步做什么')}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs hover:bg-blue-100 transition-colors"
            >
              <HelpCircle size={12} />
              卡住了
            </button>
          </div>
        </div>
      )}
      
      <div className="p-3 border-t border-gray-200 bg-gray-50">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入你的问题..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isLoading}
            className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}