import React, { useState } from 'react';
import { Copy, Trash2, Link, Unlink } from 'lucide-react';

export default function URLTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const handleEncode = () => {
    try {
      setOutput(encodeURIComponent(input));
    } catch (e) {
      setOutput('Error: Invalid input');
    }
  };

  const handleDecode = () => {
    try {
      setOutput(decodeURIComponent(input));
    } catch (e) {
      setOutput('Error: Invalid input for decoding');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">URL 编码/解码</h2>
        <p className="text-slate-500">对字符串进行 URL 编码或解码。</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">输入</label>
          <textarea
            className="w-full h-40 p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
            placeholder="在此粘贴您的 URL 或文本..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleEncode}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium cursor-pointer"
          >
            <Link size={18} />
            编码
          </button>
          <button
            onClick={handleDecode}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors font-medium cursor-pointer"
          >
            <Unlink size={18} />
            解码
          </button>
          <button
            onClick={() => { setInput(''); setOutput(''); }}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium cursor-pointer"
          >
            <Trash2 size={18} />
            清空
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-slate-700">输出</label>
            <button
              onClick={copyToClipboard}
              className="text-indigo-600 hover:text-indigo-700 text-sm flex items-center gap-1 font-medium cursor-pointer"
            >
              <Copy size={14} />
              复制
            </button>
          </div>
          <textarea
            readOnly
            className="w-full h-40 p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm outline-none"
            placeholder="结果将在此处显示..."
            value={output}
          />
        </div>
      </div>
    </div>
  );
}
