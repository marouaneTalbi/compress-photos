import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';

export default function DropZone({ onFiles, hasImages, t }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) onFiles(files);
  };

  const handleChange = (e) => {
    if (e.target.files.length > 0) onFiles(e.target.files);
    e.target.value = '';
  };

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          bg-[#0c1222] border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all duration-300
          ${dragging
            ? 'border-orange-500 bg-orange-500/5 scale-[1.01]'
            : 'border-[#1e293b] hover:border-orange-500/50'
          }
          ${hasImages ? 'p-6' : 'p-12'}
        `}
      >
        <UploadCloud
          className={`mx-auto text-slate-500 mb-4 ${hasImages ? 'w-8 h-8' : 'w-12 h-12'}`}
        />
        <p className={`font-semibold text-slate-300 ${hasImages ? 'text-sm' : 'text-base'}`}>
          {hasImages ? t.drop.addMore : t.drop.title}
        </p>
        {!hasImages && (
          <>
            <p className="text-sm text-slate-500 my-3">{t.drop.or}</p>
            <button
              type="button"
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-full hover:shadow-lg hover:shadow-orange-500/20 transition-all"
              onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
            >
              {t.drop.browse}
            </button>
            <p className="text-xs text-slate-600 mt-4 tracking-wider">{t.drop.formats}</p>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
