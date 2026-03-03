import React, { useState, useEffect } from 'react';
import { Clock, ArrowRightLeft, RefreshCw, Copy } from 'lucide-react';

export default function TimestampTool() {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [timestampInput, setTimestampInput] = useState(Math.floor(Date.now() / 1000).toString());
  const [dateOutput, setDateOutput] = useState('');
  
  const [dateInput, setDateInput] = useState(new Date().toISOString().slice(0, 19).replace('T', ' '));
  const [timestampOutput, setTimestampOutput] = useState('');

  // Update "Now" every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatToBeijing = (date: Date) => {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Shanghai'
    }).format(date).replace(/\//g, '-');
  };

  const handleTsToDate = () => {
    try {
      const ts = parseInt(timestampInput);
      if (isNaN(ts)) throw new Error('无效的时间戳');
      const date = new Date(ts * (timestampInput.length <= 10 ? 1000 : 1));
      setDateOutput(formatToBeijing(date));
    } catch (e: any) {
      setDateOutput('错误: ' + e.message);
    }
  };

  const handleDateToTs = () => {
    try {
      const date = new Date(dateInput);
      if (isNaN(date.getTime())) throw new Error('无效的日期格式');
      setTimestampOutput(Math.floor(date.getTime() / 1000).toString());
    } catch (e: any) {
      setTimestampOutput('错误: ' + e.message);
    }
  };

  useEffect(() => {
    handleTsToDate();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">时间戳转换</h2>
        <p className="text-slate-500">在 Unix 时间戳和北京时间之间进行转换。</p>
      </div>

      {/* Current Time */}
      <div className="p-6 bg-indigo-600 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg shadow-indigo-200">
        <div className="flex items-center gap-3">
          <Clock className="animate-pulse" />
          <span className="text-lg font-medium opacity-90">当前时间戳 (Unix):</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-3xl font-mono font-bold">{now}</span>
          <button 
            onClick={() => navigator.clipboard.writeText(now.toString())}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
            title="复制当前时间戳"
          >
            <Copy size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Timestamp to Date */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">时间戳 → 北京时间</h3>
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Unix 时间戳 (秒或毫秒)</label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
              value={timestampInput}
              onChange={(e) => setTimestampInput(e.target.value)}
            />
          </div>
          <button 
            onClick={handleTsToDate}
            className="w-full flex items-center justify-center gap-2 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors cursor-pointer"
          >
            <ArrowRightLeft size={18} />
            转换
          </button>
          <div className="space-y-2 pt-2">
            <label className="text-xs text-slate-500">结果 (UTC+8)</label>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-mono font-bold text-slate-700">{dateOutput}</span>
              <button 
                onClick={() => navigator.clipboard.writeText(dateOutput)}
                className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Date to Timestamp */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">北京时间 → 时间戳</h3>
          <div className="space-y-2">
            <label className="text-xs text-slate-500">日期时间 (YYYY-MM-DD HH:mm:ss)</label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
            />
          </div>
          <button 
            onClick={handleDateToTs}
            className="w-full flex items-center justify-center gap-2 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors cursor-pointer"
          >
            <ArrowRightLeft size={18} />
            转换
          </button>
          <div className="space-y-2 pt-2">
            <label className="text-xs text-slate-500">结果 (Unix 时间戳)</label>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-mono font-bold text-slate-700">{timestampOutput}</span>
              <button 
                onClick={() => navigator.clipboard.writeText(timestampOutput)}
                className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
