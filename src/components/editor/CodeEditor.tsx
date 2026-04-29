import React, { useState, useCallback } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { Play, RotateCcw, Download, Copy } from 'lucide-react';
import { runPythonCode } from '../../services/pyodide';

interface CodeEditorProps {
  initialCode?: string;
  projectId?: string;
  onCodeChange?: (code: string) => void;
}

export default function CodeEditor({ initialCode = '', projectId, onCodeChange }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleEditorMount: OnMount = (editor) => {
    editor.focus();
  };

  const handleChange = useCallback((value: string | undefined) => {
    const newCode = value || '';
    setCode(newCode);
    onCodeChange?.(newCode);
  }, [onCodeChange]);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('');
    setHasError(false);
    
    const startTime = Date.now();
    const result = await runPythonCode(code);
    const endTime = Date.now();
    
    if (result.success) {
      const outputStr = result.result?.toString() || '运行成功';
      setOutput(`执行耗时: ${(endTime - startTime).toFixed(2)}ms\n\n${outputStr}`);
    } else {
      setOutput(`执行耗时: ${(endTime - startTime).toFixed(2)}ms\n\n❌ 错误: ${result.error}`);
      setHasError(true);
    }
    setIsRunning(false);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('');
    setHasError(false);
    onCodeChange?.(initialCode);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectId || 'code'}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="ml-2 text-sm text-gray-400">main.py</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="复制代码"
          >
            <Copy size={16} />
          </button>
          <button
            onClick={handleDownload}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="下载代码"
          >
            <Download size={16} />
          </button>
          <button
            onClick={handleReset}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="重置代码"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white rounded font-medium transition-colors"
          >
            <Play size={16} className={isRunning ? 'animate-pulse' : ''} />
            {isRunning ? '运行中...' : '运行'}
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1">
          <Editor
            height="100%"
            width="100%"
            language="python"
            theme="vs-dark"
            value={code}
            onChange={handleChange}
            onMount={handleEditorMount}
            options={{
              fontSize: 14,
              lineNumbers: 'on',
              minimap: { enabled: false },
              tabSize: 4,
              insertSpaces: true,
              wordWrap: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              folding: true,
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            }}
          />
        </div>
        
        <div className="w-1/3 border-l border-gray-700 flex flex-col">
          <div className="px-4 py-2 bg-gray-800 border-b border-gray-700">
            <span className="text-sm text-gray-400">输出结果</span>
          </div>
          <div 
            className={`flex-1 p-4 overflow-auto font-mono text-sm ${hasError ? 'text-red-400' : 'text-green-400'}`}
          >
            {output || '点击运行按钮执行代码...'}
          </div>
        </div>
      </div>
    </div>
  );
}