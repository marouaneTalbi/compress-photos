import { saveAs } from 'file-saver';
import JSZip from 'jszip';

export async function downloadFiles(files) {
  if (!files || files.length === 0) return;
  if (files.length === 1) {
    saveAs(files[0].blob, files[0].name);
    return;
  }
  const zip = new JSZip();
  files.forEach((f) => zip.file(f.name, f.blob));
  const content = await zip.generateAsync({ type: 'blob' });
  saveAs(content, 'compress-photos.zip');
}
