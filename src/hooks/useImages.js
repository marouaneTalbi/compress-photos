import { useState } from 'react';
import { compressImage } from '../utils/compress.js';
import { convertImage } from '../utils/convert.js';
import { resizeImage } from '../utils/resize.js';
import { downloadFiles } from '../utils/download.js';

export function useImages() {
  const [images, setImages] = useState([]);
  const [processing, setProcessing] = useState(false);

  const addImages = (files) => {
    const newImages = Array.from(files).map(file => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
      originalSize: file.size,
      processedFile: null,
      processedSize: null,
      progress: 0,
      done: false,
    }));
    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (id) => {
    setImages(prev => {
      const img = prev.find(i => i.id === id);
      if (img) URL.revokeObjectURL(img.preview);
      return prev.filter(i => i.id !== id);
    });
  };

  const clearAll = () => {
    setImages(prev => {
      prev.forEach(img => URL.revokeObjectURL(img.preview));
      return [];
    });
  };

  const processImages = async (mode, options) => {
    setProcessing(true);
    const currentImages = await new Promise(resolve => {
      setImages(prev => { resolve(prev); return prev; });
    });
    for (let i = 0; i < currentImages.length; i++) {
      const img = currentImages[i];
      try {
        let result;
        if (mode === 'compress') {
          result = await compressImage(img.file, options.quality / 100, (p) => {
            setImages(prev => prev.map(im => im.id === img.id ? { ...im, progress: p } : im));
          });
        } else if (mode === 'convert') {
          result = await convertImage(img.file, options.format, options.quality / 100);
        } else if (mode === 'resize') {
          result = await resizeImage(img.file, options.width, options.height, 0.9);
        }
        setImages(prev => prev.map(im => im.id === img.id ? {
          ...im, processedFile: result, processedSize: result.size, progress: 100, done: true
        } : im));
      } catch (e) {
        console.error(e);
        setImages(prev => prev.map(im => im.id === img.id ? { ...im, progress: 100, done: true } : im));
      }
    }
    setProcessing(false);
  };

  const downloadAll = async (currentImages) => {
    const files = currentImages.filter(i => i.processedFile).map(i => ({
      blob: i.processedFile,
      name: i.processedFile.name || i.file.name,
    }));
    await downloadFiles(files);
  };

  return { images, processing, addImages, removeImage, clearAll, processImages, downloadAll };
}
