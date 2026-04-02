import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';

function formatSize(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function Results({ images, t }) {
  const doneImages = images.filter(i => i.done && i.processedSize);
  if (doneImages.length === 0) return null;

  const totalOriginal = doneImages.reduce((sum, i) => sum + i.originalSize, 0);
  const totalProcessed = doneImages.reduce((sum, i) => sum + i.processedSize, 0);
  const savings = totalOriginal > 0 ? Math.round((1 - totalProcessed / totalOriginal) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#0c1222] border border-[#1e293b] rounded-2xl p-5 max-w-3xl mx-auto mt-6"
    >
      <div className="flex justify-around items-center flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="text-emerald-400" size={18} />
          <span className="text-sm font-semibold text-slate-200">
            {doneImages.length} {t.results.images}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <span>{formatSize(totalOriginal)}</span>
          <ArrowRight className="text-slate-500" size={14} />
          <span>{formatSize(totalProcessed)}</span>
        </div>
        <div className="text-center">
          <p className="text-2xl font-extrabold text-emerald-400">{savings}%</p>
          <p className="text-xs text-slate-500">{t.results.savings}</p>
        </div>
      </div>
    </motion.div>
  );
}
