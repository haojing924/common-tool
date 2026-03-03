import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw } from 'lucide-react';

export default function ColorTool() {
  const [hex, setHex] = useState('#6366f1');
  const [rgb, setRgb] = useState('rgb(99, 102, 241)');
  const [hsl, setHsl] = useState('hsl(239, 84%, 67%)');

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const updateFromHex = (value: string) => {
    setHex(value);
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(value)) {
      const rgbVal = hexToRgb(value);
      if (rgbVal) {
        const newRgb = `rgb(${rgbVal.r}, ${rgbVal.g}, ${rgbVal.b})`;
        setRgb(newRgb);
        const hslVal = rgbToHsl(rgbVal.r, rgbVal.g, rgbVal.b);
        setHsl(`hsl(${hslVal.h}, ${hslVal.s}%, ${hslVal.l}%)`);
      }
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">颜色转换</h2>
        <p className="text-slate-500">在 HEX、RGB 和 HSL 颜色格式之间进行转换。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">HEX</label>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
                value={hex}
                onChange={(e) => updateFromHex(e.target.value)}
              />
              <button onClick={() => copyToClipboard(hex)} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer">
                <Copy size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">RGB</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono outline-none"
                value={rgb}
              />
              <button onClick={() => copyToClipboard(rgb)} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer">
                <Copy size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">HSL</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono outline-none"
                value={hsl}
              />
              <button onClick={() => copyToClipboard(hsl)} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer">
                <Copy size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <div 
            className="w-full aspect-square rounded-xl shadow-inner border border-black/5"
            style={{ backgroundColor: hex }}
          />
          <div className="text-center">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">预览</p>
            <p className="text-xl font-mono font-semibold">{hex.toUpperCase()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
