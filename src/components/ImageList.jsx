import { AnimatePresence } from 'framer-motion';
import ImageItem from './ImageItem.jsx';

export default function ImageList({ images, onRemove }) {
  if (!images || images.length === 0) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-6 max-w-4xl mx-auto">
      <AnimatePresence>
        {images.map((image) => (
          <ImageItem key={image.id} image={image} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  );
}
