import React, { useState } from 'react';
import { Copy, Trash2, AlignLeft, FileJson, ChevronDown, ChevronRight } from 'lucide-react';
import { JsonView, defaultStyles } from 'react-json-view-lite';
import 'react-json-view-lite/dist/index.css';

const customJsonStyles = {
  container: 'font-mono text-[13px] leading-relaxed text-slate-700',
  basicChildStyle: 'ml-5 border-l border-slate-200 pl-4 py-0.5',
  label: 'text-indigo-600 font-medium mr-2',
  nullValue: 'text-slate-400 italic',
  undefinedValue: 'text-slate-400 italic',
  stringValue: 'text-emerald-600',
  booleanValue: 'text-orange-600',
  numberValue: 'text-blue-600',
  otherValue: 'text-slate-500',
  punctuation: 'text-slate-300',
  collapseIcon: 'json-collapse-icon cursor-pointer text-slate-400 hover:text-indigo-600 transition-colors mr-1 inline-block transform transition-transform duration-200',
  expandIcon: 'json-expand-icon cursor-pointer text-slate-400 hover:text-indigo-600 transition-colors mr-1 inline-block transform -rotate-90 transition-transform duration-200',
  collapsedContent: 'json-collapsed-content text-slate-400 text-[11px] bg-slate-100 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-200 ml-1'
};

export default function JSONTool() {
  const [input, setInput] = useState('');
  const [jsonObject, setJsonObject] = useState<any>(null);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState<'tree' | 'text'>('text');

  const handleFormat = () => {
    setError('');
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setJsonObject(parsed);
      setOutput(JSON.stringify(parsed, null, 2));
      setViewMode('tree');
    } catch (e: any) {
      setError(e.message);
      setJsonObject(null);
      setOutput('');
    }
  };

  const handleMinify = () => {
    setError('');
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setJsonObject(null);
      setOutput(JSON.stringify(parsed));
      setViewMode('text');
    } catch (e: any) {
      setError(e.message);
      setJsonObject(null);
      setOutput('');
    }
  };

  const copyToClipboard = () => {
    const textToCopy = viewMode === 'tree' && jsonObject 
      ? JSON.stringify(jsonObject, null, 2) 
      : output;
    navigator.clipboard.writeText(textToCopy);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">JSON 格式化</h2>
        <p className="text-slate-500">美化或压缩您的 JSON 数据，支持层级折叠。</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">输入 JSON</label>
          <textarea
            className="w-full h-60 p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
            placeholder="在此粘贴原始 JSON..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleFormat}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium cursor-pointer"
          >
            <FileJson size={18} />
            美化并折叠
          </button>
          <button
            onClick={handleMinify}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors font-medium cursor-pointer"
          >
            <AlignLeft size={18} />
            压缩
          </button>
          <button
            onClick={() => { setInput(''); setOutput(''); setJsonObject(null); setError(''); }}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium cursor-pointer"
          >
            <Trash2 size={18} />
            清空
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm font-mono">
            错误: {error}
          </div>
        )}

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-slate-700">输出结果</label>
              {output && (
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  <button 
                    onClick={() => setViewMode('tree')}
                    disabled={!jsonObject}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'tree' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'}`}
                  >
                    树状视图
                  </button>
                  <button 
                    onClick={() => setViewMode('text')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'text' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700 cursor-pointer'}`}
                  >
                    文本视图
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={copyToClipboard}
              disabled={!output}
              className="text-indigo-600 hover:text-indigo-700 text-sm flex items-center gap-1 font-medium disabled:opacity-50 cursor-pointer"
            >
              <Copy size={14} />
              复制
            </button>
          </div>
          
          <div className="w-full min-h-[20rem] max-h-[40rem] p-6 rounded-xl border border-slate-200 bg-white font-mono text-sm overflow-auto custom-scrollbar shadow-inner">
            {viewMode === 'tree' && jsonObject ? (
              <div className="json-tree-container">
                <JsonView 
                  data={jsonObject} 
                  shouldExpandNode={() => true} 
                  style={customJsonStyles}
                />
              </div>
            ) : (
              <pre className="whitespace-pre-wrap break-all text-slate-600 leading-relaxed">
                {output || <span className="text-slate-400 italic">格式化后的 JSON 将在此处显示...</span>}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
