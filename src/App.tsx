import React, { useState } from 'react';
import { 
  Layout, 
  Link as LinkIcon, 
  FileJson, 
  Diff, 
  Palette, 
  Pipette, 
  Search, 
  Menu, 
  X,
  ChevronRight,
  Github,
  Clock,
  QrCode
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// Tools
import URLTool from './components/tools/URLTool';
import JSONTool from './components/tools/JSONTool';
import DiffTool from './components/tools/DiffTool';
import ColorTool from './components/tools/ColorTool';
import ImageColorTool from './components/tools/ImageColorTool';
import RegexTool from './components/tools/RegexTool';
import TimestampTool from './components/tools/TimestampTool';
import QRCodeTool from './components/tools/QRCodeTool';

type ToolId = 'url' | 'json' | 'diff' | 'color' | 'image-color' | 'regex' | 'timestamp' | 'qrcode';

interface Tool {
  id: ToolId;
  name: string;
  description: string;
  icon: React.ElementType;
  component: React.ElementType;
}

const TOOLS: Tool[] = [
  {
    id: 'url',
    name: 'URL 工具',
    description: 'URL 编码/解码',
    icon: LinkIcon,
    component: URLTool
  },
  {
    id: 'json',
    name: 'JSON 格式化',
    description: '美化/压缩 JSON',
    icon: FileJson,
    component: JSONTool
  },
  {
    id: 'diff',
    name: '文本对比',
    description: '比较文本差异',
    icon: Diff,
    component: DiffTool
  },
  {
    id: 'color',
    name: '颜色转换',
    description: 'HEX, RGB, HSL 转换',
    icon: Palette,
    component: ColorTool
  },
  {
    id: 'image-color',
    name: '图片取色',
    description: '从图片中提取颜色',
    icon: Pipette,
    component: ImageColorTool
  },
  {
    id: 'regex',
    name: '正则测试',
    description: '测试正则表达式',
    icon: Search,
    component: RegexTool
  },
  {
    id: 'timestamp',
    name: '时间戳转换',
    description: 'Unix 时间戳转换',
    icon: Clock,
    component: TimestampTool
  },
  {
    id: 'qrcode',
    name: '二维码生成',
    description: '链接生成二维码',
    icon: QrCode,
    component: QRCodeTool
  }
];

export default function App() {
  const [activeToolId, setActiveToolId] = useState<ToolId>('url');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const activeTool = TOOLS.find(t => t.id === activeToolId)!;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 p-4 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-colors cursor-pointer"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 transition-transform duration-300 lg:relative lg:translate-x-0",
          !isSidebarOpen && "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg">
                <Layout size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">开发者工具箱</h1>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">v1.0.0</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
            <p className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">常用工具</p>
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveToolId(tool.id);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group cursor-pointer",
                  activeToolId === tool.id 
                    ? "bg-indigo-50 text-indigo-700 shadow-sm" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <tool.icon 
                  size={20} 
                  className={cn(
                    "transition-colors",
                    activeToolId === tool.id ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"
                  )} 
                />
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold">{tool.name}</p>
                </div>
                {activeToolId === tool.id && (
                  <motion.div layoutId="active-indicator">
                    <ChevronRight size={16} className="text-indigo-400" />
                  </motion.div>
                )}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-slate-100">
            <a 
              href="#" 
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Github size={18} />
              <span>开源代码</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <span>工具</span>
            <ChevronRight size={14} />
            <span className="text-slate-900">{activeTool.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-xs font-medium text-slate-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              系统运行正常
            </div>
          </div>
        </header>

        {/* Tool View */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeToolId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <activeTool.component />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
