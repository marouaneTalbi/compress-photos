export default function CompressOptions({ quality, setQuality, t }) {
  return (
    <div className="bg-[#0c1222] border border-[#1e293b] rounded-2xl p-6 max-w-2xl mx-auto mt-4">
      <p className="text-sm font-semibold text-slate-300 mb-3">{t.compress.label}</p>
      <input
        type="range"
        min={10}
        max={100}
        step={5}
        value={quality}
        onChange={(e) => setQuality(Number(e.target.value))}
      />
      <p className="text-3xl font-extrabold text-white text-center mt-2">{quality}%</p>
      <p className="text-xs text-slate-500 text-center mt-1">{t.compress.hint}</p>
    </div>
  );
}
