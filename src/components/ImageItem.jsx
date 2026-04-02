import { X } from 'lucide-react';
import { motion } from 'framer-motion';

function formatSize(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function ImageItem({ image, onRemove }) {
  const reduction = image.done && image.processedSize && image.originalSize
    ? Math.round((1 - image.processedSize / image.originalSize) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="bg-[#0c1222] border border-[#1e293b] rounded-xl overflow-hidden relative"
    >
      <div className="aspect-square w-full bg-[#1e293b] relative">
        <img
          src={image.preview}
          alt={image.file.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-3">
        <p className="text-xs font-medium text-slate-300 truncate">{image.file.name}</p>
        {!image.done ? (
          <p className="text-[11px] text-slate-500">{formatSize(image.originalSize)}</p>
        ) : (
          <div className="flex justify-between items-center mt-0.5">
            <span className="text-[11px] text-emerald-400">{formatSize(image.processedSize)}</span>
            {reduction !== null && reduction > 0 && (
              <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                -{reduction}%
              </span>
            )}
          </div>
        )}
      </div>

      {!image.done && image.progress > 0 && (
        <div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full transition-all duration-500"
          style={{ width: `${image.progress}%` }}
        />
      )}

      <button
        onClick={() => onRemove(image.id)}
        className="absolute top-2 right-2 bg-black/50 rounded-full p-1.5 hover:bg-red-500 transition"
      >
        <X className="w-3 h-3 text-white" />
      </button>
    </motion.div>
  );
}
