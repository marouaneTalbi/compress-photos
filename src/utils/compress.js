import imageCompression from 'browser-image-compression';

export async function compressImage(file, quality, onProgress) {
  const options = {
    maxSizeMB: quality <= 0.3 ? 0.1 : quality <= 0.5 ? 0.3 : quality <= 0.7 ? 0.8 : quality <= 0.9 ? 2 : 5,
    maxWidthOrHeight: 4096,
    useWebWorker: true,
    initialQuality: quality,
    onProgress: onProgress,
  };
  try {
    const compressed = await imageCompression(file, options);
    return compressed;
  } catch (error) {
    console.error('Compression error:', error);
    return file;
  }
}
