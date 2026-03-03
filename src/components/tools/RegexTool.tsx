import React, { useState, useEffect } from 'react';
import { Search, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function RegexTool() {
  const [regex, setRegex] = useState('');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState('');
  const [matches, setMatches] = useState<RegExpMatchArray[]>([]);
  const [error, setError] = useState<string | null>(null);

  const COMMON_REGEX = [
    { name: '邮箱地址', value: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$', flags: 'g' },
    { name: '手机号码 (中国)', value: '^1[3-9]\\d{9}$', flags: 'g' },
    { name: '身份证号 (18位)', value: '^[1-9]\\d{5}(18|19|20)\\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\\d{3}[0-9Xx]$', flags: 'g' },
    { name: '中文字符', value: '[\\u4e00-\\u9fa5]', flags: 'g' },
    { name: 'URL 链接', value: 'https?://[\\w\\-]+(\\.[\\w\\-]+)+([\\w\\-\\.,@?^=%&:/~\\+#]*[\\w\\-\\@?^=%&/~\\+#])?', flags: 'g' },
    { name: 'IPv4 地址', value: '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$', flags: 'g' },
    { name: '日期 (YYYY-MM-DD)', value: '^\\d{4}-\\d{2}-\\d{2}$', flags: 'g' },
    { name: '邮政编码', value: '^[1-9]\\d{5}$', flags: 'g' },
  ];

  const applyCommonRegex = (item: typeof COMMON_REGEX[0]) => {
    setRegex(item.value);
    setFlags(item.flags);
  };

  useEffect(() => {
    if (!regex) {
      setMatches([]);
      setError(null);
      return;
    }

    try {
      const re = new RegExp(regex, flags);
      const allMatches: RegExpMatchArray[] = [];
      let match;

      if (flags.includes('g')) {
        while ((match = re.exec(testString)) !== null) {
          allMatches.push(match);
          if (match.index === re.lastIndex) re.lastIndex++; // Prevent infinite loops
        }
      } else {
        match = testString.match(re);
        if (match) allMatches.push(match);
      }

      setMatches(allMatches);
      setError(null);
    } catch (e: any) {
      setError(e.message);
      setMatches([]);
    }
  }, [regex, flags, testString]);

  const highlightMatches = () => {
    if (!regex || error || matches.length === 0) return testString;

    let result: React.ReactNode[] = [];
    let lastIndex = 0;

    matches.forEach((match, i) => {
      const start = match.index!;
      const end = start + match[0].length;

      // Add text before match
      result.push(testString.substring(lastIndex, start));
      // Add highlighted match
      result.push(
        <span key={i} className="bg-yellow-200 text-yellow-900 rounded-sm px-0.5">
          {match[0]}
        </span>
      );
      lastIndex = end;
    });

    // Add remaining text
    result.push(testString.substring(lastIndex));
    return result;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">正则测试器</h2>
        <p className="text-slate-500">针对示例文本测试您的正则表达式。</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">常用正则</label>
          <div className="flex flex-wrap gap-2">
            {COMMON_REGEX.map((item, i) => (
              <button
                key={i}
                onClick={() => applyCommonRegex(item)}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all cursor-pointer"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3 space-y-2">
            <label className="text-sm font-medium text-slate-700">正则表达式</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <span className="font-mono">/</span>
              </div>
              <input
                type="text"
                className="w-full pl-6 pr-12 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
                placeholder="[a-z]+"
                value={regex}
                onChange={(e) => setRegex(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                <span className="font-mono">/</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">修饰符 (Flags)</label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
              placeholder="gim"
              value={flags}
              onChange={(e) => setFlags(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm">
            <AlertCircle size={16} />
            <span>无效的正则: {error}</span>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">测试字符串</label>
          <textarea
            className="w-full h-40 p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
            placeholder="输入要测试的字符串..."
            value={testString}
            onChange={(e) => setTestString(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-slate-700">匹配结果 ({matches.length})</label>
            {matches.length > 0 && !error && (
              <span className="flex items-center gap-1 text-xs font-medium text-green-600">
                <CheckCircle2 size={12} />
                找到匹配项
              </span>
            )}
          </div>
          <div className="w-full min-h-[10rem] p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm whitespace-pre-wrap break-all custom-scrollbar">
            {highlightMatches()}
          </div>
        </div>
      </div>
    </div>
  );
}
