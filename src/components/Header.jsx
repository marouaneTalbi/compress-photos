import { Camera } from 'lucide-react';

export default function Header({ lang, toggleLang, t }) {
  return (
    <header className="flex justify-between items-center py-4">
      <div>
        <div className="flex items-center gap-2">
          <Camera className="text-orange-400" size={22} />
          <span className="text-xl font-extrabold text-white">Compress</span>
          <span className="text-xl font-extrabold text-orange-400">Photos</span>
        </div>
        <p className="hidden sm:block text-sm text-slate-500 mt-0.5">{t.header.subtitle}</p>
      </div>
      <button
        onClick={toggleLang}
        className="text-xs bg-[#1e293b] text-slate-300 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-[#2d3a4d] transition border border-[#2d3a4d]"
      >
        {lang === 'fr' ? 'FR | EN' : 'EN | FR'}
      </button>
    </header>
  );
}
