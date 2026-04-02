import { Wand2, Loader2, Download, Trash2 } from 'lucide-react';

export default function ActionButtons({ mode, images, processing, hasDone, onProcess, onDownload, onClear, t }) {
  if (!images || images.length === 0) return null;

  const processLabel = mode === 'convert'
    ? t.actions.processConvert
    : mode === 'resize'
    ? t.actions.processResize
    : t.actions.process;

  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-6">
      <button
        onClick={onProcess}
        disabled={processing}
        className={`flex items-center justify-center w-full sm:w-auto bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold px-10 py-3.5 rounded-full text-sm hover:shadow-xl hover:shadow-orange-500/25 hover:scale-[1.03] transition-all duration-300 ${
          processing ? 'opacity-80 cursor-not-allowed' : ''
        }`}
      >
        {processing ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            {t.actions.processing}
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4 mr-2" />
            {processLabel}
          </>
        )}
      </button>

      {hasDone && (
        <button
          onClick={onDownload}
          className="flex items-center justify-center w-full sm:w-auto bg-[#0c1222] text-white font-semibold px-8 py-3 rounded-full border border-[#1e293b] text-sm hover:bg-[#1e293b] transition"
        >
          <Download className="w-4 h-4 mr-2" />
          {t.actions.download}
        </button>
      )}

      <button
        onClick={onClear}
        className="flex items-center text-slate-500 hover:text-red-400 text-xs transition mt-2 sm:mt-0"
      >
        <Trash2 className="w-3 h-3 mr-1" />
        {t.actions.clear}
      </button>
    </div>
  );
}
