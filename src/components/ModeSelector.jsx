import { Minimize2, RefreshCw, Maximize2 } from 'lucide-react';

export default function ModeSelector({ mode, setMode, t }) {
  const modes = [
    { id: 'compress', label: t.modes.compress, Icon: Minimize2 },
    { id: 'convert', label: t.modes.convert, Icon: RefreshCw },
    { id: 'resize', label: t.modes.resize, Icon: Maximize2 },
  ];

  return (
    <div className="flex justify-center gap-2 mt-6 flex-wrap">
      {modes.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => setMode(id)}
          className={`flex items-center px-5 py-2 rounded-full text-sm font-semibold transition-all ${
            mode === id
              ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/20'
              : 'bg-[#0c1222] text-slate-400 border border-[#1e293b] hover:text-white hover:border-slate-600'
          }`}
        >
          <Icon className="w-4 h-4 mr-2" />
          {label}
        </button>
      ))}
    </div>
  );
}
