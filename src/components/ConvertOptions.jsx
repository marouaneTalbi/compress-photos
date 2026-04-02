export default function ConvertOptions({ format, setFormat, quality, setQuality, t }) {
  const formats = ['jpeg', 'png', 'webp'];
  const labels = { jpeg: 'JPG', png: 'PNG', webp: 'WebP' };

  return (
    <div className="bg-[#0c1222] border border-[#1e293b] rounded-2xl p-6 max-w-2xl mx-auto mt-4">
      <p className="text-sm font-semibold text-slate-300 mb-3">{t.convert.label}</p>
      <div className="flex gap-3 justify-center flex-wrap">
        {formats.map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
              format === f
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                : 'bg-[#1e293b] text-slate-400 hover:text-white'
            }`}
          >
            {labels[f]}
          </button>
        ))}
      </div>
      {(format === 'jpeg' || format === 'webp') && (
        <div className="mt-5">
          <p className="text-sm font-semibold text-slate-300 mb-3">{t.convert.quality}</p>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
          />
          <p className="text-3xl font-extrabold text-white text-center mt-2">{quality}%</p>
        </div>
      )}
    </div>
  );
}
