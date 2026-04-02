import { useState } from 'react';
import { Link2, Unlink2 } from 'lucide-react';

export default function ResizeOptions({ width, setWidth, height, setHeight, keepRatio, setKeepRatio, originalRatio, t }) {
  const [activePreset, setActivePreset] = useState(null);

  const applyPreset = (preset) => {
    setActivePreset(preset);
    if (preset === '50%') {
      setWidth(w => Math.round(w * 0.5));
      setHeight(h => Math.round(h * 0.5));
    } else if (preset === '75%') {
      setWidth(w => Math.round(w * 0.75));
      setHeight(h => Math.round(h * 0.75));
    } else if (preset === '1080p') {
      setWidth(1920);
      setHeight(1080);
    } else if (preset === '720p') {
      setWidth(1280);
      setHeight(720);
    }
  };

  const handleWidth = (val) => {
    const w = parseInt(val) || 0;
    setWidth(w);
    if (keepRatio && originalRatio && w) {
      setHeight(Math.round(w / originalRatio));
    }
    setActivePreset(null);
  };

  const handleHeight = (val) => {
    const h = parseInt(val) || 0;
    setHeight(h);
    if (keepRatio && originalRatio && h) {
      setWidth(Math.round(h * originalRatio));
    }
    setActivePreset(null);
  };

  const presets = [
    { label: t.resize.presets.half, value: '50%' },
    { label: t.resize.presets.threeQuarter, value: '75%' },
    { label: t.resize.presets.fhd, value: '1080p' },
    { label: t.resize.presets.hd, value: '720p' },
  ];

  return (
    <div className="bg-[#0c1222] border border-[#1e293b] rounded-2xl p-6 max-w-2xl mx-auto mt-4">
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <div className="flex flex-col items-center gap-1">
          <label className="text-xs text-slate-500">{t.resize.width}</label>
          <input
            type="number"
            value={width || ''}
            onChange={(e) => handleWidth(e.target.value)}
            className="bg-[#1e293b] border border-[#2d3a4d] rounded-xl px-4 py-3 text-white text-center w-28 text-sm font-mono focus:outline-none focus:border-orange-500/50"
          />
        </div>
        <span className="text-slate-500 text-lg mx-3 mt-5">×</span>
        <div className="flex flex-col items-center gap-1">
          <label className="text-xs text-slate-500">{t.resize.height}</label>
          <input
            type="number"
            value={height || ''}
            onChange={(e) => handleHeight(e.target.value)}
            className="bg-[#1e293b] border border-[#2d3a4d] rounded-xl px-4 py-3 text-white text-center w-28 text-sm font-mono focus:outline-none focus:border-orange-500/50"
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mt-4">
        <button
          onClick={() => setKeepRatio(!keepRatio)}
          className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg transition ${
            keepRatio ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30' : 'bg-[#1e293b] text-slate-400 hover:text-white'
          }`}
        >
          {keepRatio ? <Link2 className="w-3 h-3" /> : <Unlink2 className="w-3 h-3" />}
          {t.resize.keepRatio}
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4 flex-wrap">
        {presets.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => applyPreset(value)}
            className={`px-4 py-2 rounded-lg text-xs transition cursor-pointer ${
              activePreset === value
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                : 'bg-[#1e293b] text-slate-400 hover:text-white hover:bg-[#2d3a4d]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
