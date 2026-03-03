import React, { useState, useRef } from 'react';
import { Upload, Pipette, Copy } from 'lucide-react';

export default function ImageColorTool() {
  const [image, setImage] = useState<string | null>(null);
  const [pickedColor, setPickedColor] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePickColor = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!canvasRef.current || !imgRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = imgRef.current;
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);

    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * img.naturalWidth;
    const y = ((e.clientY - rect.top) / rect.height) * img.naturalHeight;

    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const hex = '#' + ((1 << 24) + (pixel[0] << 16) + (pixel[1] << 8) + pixel[2]).toString(16).slice(1);
    setPickedColor(hex);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">图片取色器</h2>
        <p className="text-slate-500">上传图片并点击任意位置以提取颜色。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {!image ? (
            <label className="flex flex-col items-center justify-center w-full h-80 border-2 border-dashed border-slate-300 rounded-2xl bg-white hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-12 h-12 text-slate-400 group-hover:text-indigo-500 transition-colors mb-4" />
                <p className="mb-2 text-sm text-slate-500">
                  <span className="font-semibold">点击上传</span> 或拖拽图片至此
                </p>
                <p className="text-xs text-slate-400">支持 PNG, JPG 或 WEBP</p>
              </div>
              <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
            </label>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center min-h-[400px]">
              <img
                ref={imgRef}
                src={image}
                alt="Uploaded"
                className="max-w-full max-h-[600px] cursor-crosshair"
                onClick={handlePickColor}
                referrerPolicy="no-referrer"
              />
              <canvas ref={canvasRef} className="hidden" />
              <button 
                onClick={() => setImage(null)}
                className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur shadow-sm rounded-lg text-xs font-medium text-slate-600 hover:bg-white transition-colors cursor-pointer"
              >
                更换图片
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">提取的颜色</h3>
            {pickedColor ? (
              <div className="space-y-4">
                <div 
                  className="w-full h-24 rounded-xl shadow-inner border border-black/5"
                  style={{ backgroundColor: pickedColor }}
                />
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="font-mono font-bold text-lg">{pickedColor.toUpperCase()}</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(pickedColor)}
                    className="p-2 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                  >
                    <Copy size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-center space-y-2">
                <Pipette size={32} />
                <p className="text-sm">点击图片以提取颜色</p>
              </div>
            )}
          </div>
          
          <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
            <h4 className="text-sm font-semibold text-indigo-900 mb-2">使用说明</h4>
            <p className="text-xs text-indigo-700 leading-relaxed">
              我们使用隐藏的 canvas 元素来读取上传图片的像素数据。您的图片在浏览器本地处理，绝不会上传到任何服务器。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
