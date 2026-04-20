import { useState } from 'react';
import Header from './components/Header.jsx';
import DropZone from './components/DropZone.jsx';
import ModeSelector from './components/ModeSelector.jsx';
import CompressOptions from './components/CompressOptions.jsx';
import ConvertOptions from './components/ConvertOptions.jsx';
import ResizeOptions from './components/ResizeOptions.jsx';
import ImageList from './components/ImageList.jsx';
import ActionButtons from './components/ActionButtons.jsx';
import Results from './components/Results.jsx';
import SeoContent from './components/SeoContent.jsx';
import FaqSection from './components/FaqSection.jsx';
import GuideSection from './components/GuideSection.jsx';
import OtherTools from './components/OtherTools.jsx';
import AboutSection from './components/AboutSection.jsx';
import Footer from './components/Footer.jsx';
import { useImages } from './hooks/useImages.js';
import { useLang } from './hooks/useLang.js';

export default function App() {
  const [mode, setMode] = useState('compress');
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState('webp');
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);
  const [keepRatio, setKeepRatio] = useState(true);

  const { images, processing, addImages, removeImage, clearAll, processImages, downloadAll } = useImages();
  const { lang, t, toggleLang } = useLang();

  const hasImages = images.length > 0;
  const hasDone = images.some(i => i.done);

  const originalRatio = width && height ? width / height : 1;

  const handleProcess = () => {
    const options = mode === 'compress'
      ? { quality }
      : mode === 'convert'
      ? { format, quality }
      : { width, height };
    processImages(mode, options);
  };

  const handleDownload = () => {
    downloadAll(images);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <Header lang={lang} toggleLang={toggleLang} t={t} />

      <DropZone onFiles={addImages} hasImages={hasImages} t={t} />

      {hasImages && (
        <>
          <ModeSelector mode={mode} setMode={setMode} t={t} />

          {mode === 'compress' && (
            <CompressOptions quality={quality} setQuality={setQuality} t={t} />
          )}
          {mode === 'convert' && (
            <ConvertOptions
              format={format}
              setFormat={setFormat}
              quality={quality}
              setQuality={setQuality}
              t={t}
            />
          )}
          {mode === 'resize' && (
            <ResizeOptions
              width={width}
              setWidth={setWidth}
              height={height}
              setHeight={setHeight}
              keepRatio={keepRatio}
              setKeepRatio={setKeepRatio}
              originalRatio={originalRatio}
              t={t}
            />
          )}

          <ImageList images={images} onRemove={removeImage} />

          <ActionButtons
            mode={mode}
            images={images}
            processing={processing}
            hasDone={hasDone}
            onProcess={handleProcess}
            onDownload={handleDownload}
            onClear={clearAll}
            t={t}
          />

          {hasDone && <Results images={images} t={t} />}
        </>
      )}

      <SeoContent lang={lang} />
      <FaqSection lang={lang} />
      <GuideSection lang={lang} />
      <OtherTools lang={lang} />
      <AboutSection lang={lang} />
      <Footer t={t} />
    </div>
  );
}
