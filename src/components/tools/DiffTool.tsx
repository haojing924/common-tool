import React, { useState } from 'react';
import { diffLines, Change } from 'diff';
import { Trash2, Columns, Rows } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function DiffTool() {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [diffs, setDiffs] = useState<Change[]>([]);

  const handleCompare = () => {
    const result = diffLines(text1, text2);
    setDiffs(result);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">文本对比</h2>
        <p className="text-slate-500">比较两段文本并查看差异。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">原始文本</label>
          <textarea
            className="w-full h-60 p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
            placeholder="在此粘贴原始文本..."
            value={text1}
            onChange={(e) => setText1(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">修改后的文本</label>
          <textarea
            className="w-full h-60 p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
            placeholder="在此粘贴修改后的文本..."
            value={text2}
            onChange={(e) => setText2(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleCompare}
          className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium cursor-pointer"
        >
          开始对比
        </button>
        <button
          onClick={() => { setText1(''); setText2(''); setDiffs([]); }}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium cursor-pointer"
        >
          <Trash2 size={18} />
          清空
        </button>
      </div>

      {diffs.length > 0 && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">对比结果</label>
          <div className="w-full border border-slate-200 rounded-xl bg-white overflow-hidden font-mono text-sm">
            <div className="bg-slate-50 border-bottom border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 flex gap-4">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-100 border border-red-200 inline-block"></span> 已删除</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-100 border border-green-200 inline-block"></span> 已添加</span>
            </div>
            <div className="p-4 overflow-x-auto whitespace-pre custom-scrollbar max-h-[500px]">
              {diffs.map((part, index) => (
                <div
                  key={index}
                  className={cn(
                    "px-1",
                    part.added ? "bg-green-50 text-green-700" : 
                    part.removed ? "bg-red-50 text-red-700 line-through" : 
                    "text-slate-600"
                  )}
                >
                  {part.added ? '+ ' : part.removed ? '- ' : '  '}
                  {part.value}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
