Crée une application COMPLÈTE de compresseur/convertisseur/redimensionneur d'images appelée "CompressPhotos". Stack : Vite + React + Tailwind CSS v4 (@tailwindcss/vite) + lucide-react + framer-motion + browser-image-compression + file-saver + jszip.

  Le fichier src/index.css contient DÉJÀ "@import "tailwindcss";". NE CRÉE PAS de tailwind.config.js ni postcss.config.js.                                                                                                                                                                                 

  Ce site doit être PARFAIT du premier coup : beau, fonctionnel, responsive, SEO optimisé, prêt pour Google AdSense.                                                                                                                                                                                       

  ==========================================================                                                                                                                                                                                                                                               
  PARTIE 1 — DESIGN
  ==========================================================                                                                                                                                                                                                                                               

  FOND ANIMÉ — Ajoute APRÈS @import "tailwindcss" dans src/index.css :                                                                                                                                                                                                                                     

  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');                                                                                                                                                                                         

  * { margin: 0; padding: 0; box-sizing: border-box; }                                                                                                                                                                                                                                                     

  body {                                                                                                                                                                                                                                                                                                   
    font-family: 'Plus Jakarta Sans', sans-serif;                                                                                                                                                                                                                                                          
    background: #050a18;
    min-height: 100vh;                                                                                                                                                                                                                                                                                     
    color: #e2e8f0;
    overflow-x: hidden;                                                                                                                                                                                                                                                                                    
  }                                                                                                                                                                                                                                                                                                        

  COULEURS :
  - Accent principal : orange #f97316
  - Accent secondaire : rose #ec4899
  - Dégradé boutons : from-orange-500 to-pink-500                                                                                                                                                                                                                                                          
  - Fond panneaux : bg-[#0c1222] border border-[#1e293b] rounded-2xl                                                                                                                                                                                                                                       
  - Texte principal : text-slate-200
  - Texte secondaire : text-slate-400                                                                                                                                                                                                                                                                      
  - Texte discret : text-slate-500

  PAS de glassmorphism avec backdrop-blur (ça cause des bugs de perf avec les images). Utilise des fonds solides sombres.                                                                                                                                                                                  

  ==========================================================                                                                                                                                                                                                                                               
  PARTIE 2 — STRUCTURE FICHIERS
  ==========================================================

  src/                                                                                                                                                                                                                                                                                                     
  ├── App.jsx                                                                                                                                                                                                                                                                                              
  ├── index.css
  ├── main.jsx                                                                                                                                                                                                                                                                                             
  ├── components/                                                                                                                                                                                                                                                                                          
  │   ├── Header.jsx
  │   ├── DropZone.jsx
  │   ├── ModeSelector.jsx                                                                                                                                                                                                                                                                                 
  │   ├── CompressOptions.jsx
  │   ├── ConvertOptions.jsx                                                                                                                                                                                                                                                                               
  │   ├── ResizeOptions.jsx                                                                                                                                                                                                                                                                                
  │   ├── ImageList.jsx
  │   ├── ImageItem.jsx
  │   ├── ActionButtons.jsx
  │   ├── Results.jsx
  │   ├── SeoContent.jsx
  │   ├── FaqSection.jsx
  │   └── Footer.jsx
  ├── hooks/
  │   ├── useImages.js
  │   └── useLang.js
  ├── utils/
  │   ├── compress.js
  │   ├── convert.js
  │   ├── resize.js
  │   └── download.js
  └── i18n/
      ├── fr.js
      └── en.js

  ==========================================================
  PARTIE 3 — COMPOSANTS DÉTAILLÉS
  ==========================================================

  ### App.jsx
  - Conteneur max-w-5xl mx-auto px-4 py-6
  - State : mode ("compress" | "convert" | "resize"), images[], processedImages[], lang, processing
  - Flow : Header → DropZone → ModeSelector → Options → ImageList → ActionButtons → Results → SeoContent → FaqSection → Footer

  ### Header.jsx
  - Flex justify-between items-center py-4
  - GAUCHE : icône Camera (lucide) text-orange-400 + "Compress" en font-extrabold text-white + "Photos" en text-orange-400, le tout en text-xl
  - DROITE : bouton langue "FR|EN" en text-xs bg-[#1e293b] px-3 py-1.5 rounded-lg cursor-pointer hover:bg-[#2d3a4d]
  - SOUS le logo sur desktop : texte "Compressez · Convertissez · Redimensionnez vos images gratuitement" en text-sm text-slate-500
  - Sur mobile : pas de sous-titre

  ### DropZone.jsx
  - max-w-2xl mx-auto mt-8
  - bg-[#0c1222] border-2 border-dashed border-[#1e293b] rounded-2xl p-12 text-center
  - hover:border-orange-500/50 transition-all duration-300
  - Au drag over : border-orange-500 bg-orange-500/5 scale-[1.01]
  - Icône UploadCloud w-12 h-12 text-slate-500 mx-auto mb-4
  - Texte "Glissez vos images ici" text-base font-semibold text-slate-300
  - "ou" text-sm text-slate-500 my-3
  - Bouton "Parcourir" bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-full hover:shadow-lg hover:shadow-orange-500/20 transition-all cursor-pointer
  - "PNG · JPG · WebP · GIF · BMP · TIFF" text-xs text-slate-600 mt-4 tracking-wider
  - Input file caché, accept="image/*", multiple
  - Quand des images sont déjà uploadées, la zone devient plus petite (p-6) avec texte "Ajouter d'autres images"

  ### ModeSelector.jsx
  - Flex justify-center gap-2 mt-6
  - 3 boutons : "Compresser" (Minimize2), "Convertir" (RefreshCw), "Redimensionner" (Maximize2)
  - Actif : bg-gradient-to-r from-orange-500 to-pink-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-orange-500/20
  - Inactif : bg-[#0c1222] text-slate-400 px-5 py-2 rounded-full text-sm border border-[#1e293b] hover:text-white hover:border-slate-600 transition
  - Chaque bouton a l'icône (w-4 h-4 mr-2 inline) + le texte

  ### CompressOptions.jsx
  - bg-[#0c1222] border border-[#1e293b] rounded-2xl p-6 max-w-2xl mx-auto mt-4
  - Label "Qualité de compression" text-sm font-semibold text-slate-300 mb-3
  - Slider HTML input type="range" min=10 max=100 step=5 value=80
    - Style custom CSS dans index.css :
      input[type="range"] { -webkit-appearance: none; width: 100%; height: 6px; border-radius: 999px; background: #1e293b; outline: none; }
      input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(135deg, #f97316, #ec4899); cursor: pointer; box-shadow: 0 0 10px rgba(249,115,22,0.3); }
  - Valeur affichée : text-3xl font-extrabold text-white text-center mt-2 → "80%"
  - En dessous : "Plus la qualité est basse, plus le fichier sera petit" text-xs text-slate-500 text-center mt-1

  ### ConvertOptions.jsx
  - Même conteneur que CompressOptions
  - Label "Format de sortie" text-sm font-semibold text-slate-300 mb-3
  - 3 boutons en ligne : JPG, PNG, WebP
    - Actif : bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold text-sm
    - Inactif : bg-[#1e293b] text-slate-400 px-6 py-3 rounded-xl hover:text-white transition
  - Si JPG ou WebP sélectionné : affiche slider qualité (même que compress) en dessous

  ### ResizeOptions.jsx
  - Même conteneur
  - Deux inputs en ligne : Largeur [____] × [____] Hauteur
    - Style : bg-[#1e293b] border border-[#2d3a4d] rounded-xl px-4 py-3 text-white text-center w-28 text-sm font-mono
    - Le "×" entre les deux : text-slate-500 text-lg mx-3
  - Checkbox "Conserver les proportions" avec icône Link2/Unlink2 — coché par défaut
  - Presets en ligne dessous : "50%" "75%" "1080p" "720p"
    - Style pills : bg-[#1e293b] text-slate-400 px-4 py-2 rounded-lg text-xs hover:text-white hover:bg-[#2d3a4d] transition cursor-pointer
    - Actif : bg-orange-500/20 text-orange-400 border border-orange-500/30

  ### ImageList.jsx- Grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-6 max-w-4xl mx-auto
  - Si aucune image : ne pas afficher
  - Animation stagger avec framer-motion sur les items

  ### ImageItem.jsx
  - bg-[#0c1222] border border-[#1e293b] rounded-xl overflow-hidden relative
  - Image preview : aspect-square w-full object-cover bg-[#1e293b]
    - Utiliser URL.createObjectURL pour la preview
  - Infos en bas : p-3
    - Nom fichier : text-xs font-medium text-slate-300 truncate
    - Taille : text-[11px] text-slate-500 → "2.4 MB"
    - Après traitement : flex justify-between
      - Nouvelle taille : text-[11px] text-emerald-400 → "420 KB"
      - Badge réduction : bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full → "-82%"
  - Barre de progression pendant traitement : absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full transition-all duration-500
  - Bouton supprimer : absolute top-2 right-2, bg-black/50 rounded-full p-1.5 hover:bg-red-500 transition, icône X w-3 h-3 text-white
  - Animation framer-motion : initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}

  ### ActionButtons.jsx
  - Flex flex-col sm:flex-row justify-center items-center gap-3 mt-6
  - Bouton "Compresser les images" (texte change selon le mode) :
    - bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold px-10 py-3.5 rounded-full text-sm
    - hover:shadow-xl hover:shadow-orange-500/25 hover:scale-[1.03] transition-all duration-300
    - Icône Wand2 w-4 h-4 mr-2
    - Pendant traitement : texte "Traitement..." + icône Loader2 avec animate-spin
    - Disabled pendant traitement : opacity-80 cursor-not-allowed
    - w-full sm:w-auto
  - Bouton "Télécharger tout" (apparaît après traitement) :
    - bg-[#0c1222] text-white font-semibold px-8 py-3 rounded-full border border-[#1e293b] text-sm
    - hover:bg-[#1e293b] transition
    - Icône Download w-4 h-4 mr-2
    - w-full sm:w-auto
  - Bouton "Effacer tout" :
    - text-slate-500 hover:text-red-400 text-xs transition mt-2 sm:mt-0
    - Icône Trash2 w-3 h-3 mr-1

  ### Results.jsx
  - bg-[#0c1222] border border-[#1e293b] rounded-2xl p-5 max-w-3xl mx-auto mt-6
  - Flex justify-around items-center flex-wrap gap-4
  - 3 stats :
    - Nombre : icône CheckCircle text-emerald-400 + "X images" text-sm font-semibold text-slate-200
    - Taille : "X.X MB → Y.Y MB" text-sm text-slate-300 avec icône ArrowRight text-slate-500
    - Économie : "Z%" en text-2xl font-extrabold text-emerald-400 + "économisé" text-xs text-slate-500
  - Animation framer-motion : fade in + slide up

  ### Footer.jsx
  - text-center mt-16 mb-8 text-xs text-slate-600
  - "Fait avec ♥ — Aucune image envoyée, tout reste dans votre navigateur"
  - Lien "Découvrez aussi notre nettoyeur de texte → clean-mytext.com" en text-orange-400 hover:underline
  - "© 2026 CompressPhotos" en dessous

  ==========================================================
  PARTIE 4 — LOGIQUE (utils/)
  ==========================================================

  ### compress.js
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

  ### convert.js
  export function convertImage(file, format, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (format === 'jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) { reject(new Error('Conversion failed')); return; }
          const ext = format === 'jpeg' ? 'jpg' : format;
          const newName = file.name.replace(/\.[^.]+$/, '.' + ext);
          resolve(new File([blob], newName, { type: 'image/' + format }));
        }, 'image/' + format, quality);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Failed to load image')); };
      img.src = url;
    });
  }

  ### resize.js
  export function resizeImage(file, width, height, quality = 0.9) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) { reject(new Error('Resize failed')); return; }
          resolve(new File([blob], file.name, { type: file.type }));
        }, file.type, quality);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Failed to load image')); };
      img.src = url;
    });
  }

  ### download.js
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
    const content = await zip.generateAsync({ type: 'blob' });  saveAs(content, 'compress-photos.zip');
  }

  ==========================================================
  PARTIE 5 — HOOK useImages.js
  ==========================================================

  Le hook central qui gère tout le state :

  const useImages = () => {
    const [images, setImages] = useState([]); // { id, file, preview, originalSize, processedFile, processedSize, progress, done }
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
      images.forEach(img => URL.revokeObjectURL(img.preview));
      setImages([]);
    };

    const processImages = async (mode, options) => {
      setProcessing(true);
      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        try {
          let result;
          if (mode === 'compress') {
            result = await compressImage(img.file, options.quality / 100, (p) => {
              setImages(prev => prev.map(im => im.id === img.id ? { ...im, progress: p } : im));
            });
          } else if (mode === 'convert') {
            result = await convertImage(img.file, options.format, options.quality / 100);
          } else if (mode === 'resize') {
            result = await resizeImage(img.file, options.width, options.height, options.quality / 100);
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

    const downloadAll = async () => {
      const files = images.filter(i => i.processedFile).map(i => ({
        blob: i.processedFile,
        name: i.processedFile.name || i.file.name,
      }));
      await downloadFiles(files);
    };

    return { images, processing, addImages, removeImage, clearAll, processImages, downloadAll };
  };

  ==========================================================
  PARTIE 6 — i18n
  ==========================================================

  ### fr.js
  export default {
    header: { title: "CompressPhotos", subtitle: "Compressez · Convertissez · Redimensionnez vos images gratuitement" },
    modes: { compress: "Compresser", convert: "Convertir", resize: "Redimensionner" },
    drop: { title: "Glissez vos images ici", or: "ou", browse: "Parcourir les fichiers", formats: "PNG · JPG · WebP · GIF · BMP · TIFF", addMore: "Ajouter d'autres images" },
    compress: { label: "Qualité de compression", hint: "Plus la qualité est basse, plus le fichier sera petit" },
    convert: { label: "Format de sortie", quality: "Qualité" },
    resize: { width: "Largeur", height: "Hauteur", keepRatio: "Conserver les proportions", presets: { half: "50%", threeQuarter: "75%", fhd: "1080p", hd: "720p" } },
    actions: { process: "Compresser les images", processConvert: "Convertir les images", processResize: "Redimensionner les images", processing: "Traitement...", download: "Télécharger tout", clear: "Tout effacer" },
    results: { title: "Résultat", images: "images traitées", before: "Avant", after: "Après", savings: "économisé" },
    footer: { privacy: "Aucune image envoyée — tout reste dans votre navigateur", also: "Découvrez aussi", textCleaner: "notre nettoyeur de texte", rights: "© 2026 CompressPhotos" },
  }

  ### en.js — même structure traduite en anglais

  ==========================================================
  PARTIE 7 — SEO (public/index.html)
  ==========================================================

  <!DOCTYPE html>
  <html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />  <title>CompressPhotos — Compresser, convertir et redimensionner des images en ligne gratuitement</title>
    <meta name="description" content="Compressez, convertissez et redimensionnez vos images en ligne gratuitement. PNG, JPG, WebP. Sans inscription, 100% privé. Tout reste dans votre navigateur. Aucune image envoyée sur un serveur.">
    <meta name="keywords" content="compresser image, compress photo, convertir png en jpg, réduire taille image, compress image online free, convert image format, resize image online, compresser photo en ligne, image compressor">
    <meta property="og:title" content="CompressPhotos — Compresseur d'images en ligne gratuit">
    <meta property="og:description" content="Compressez, convertissez et redimensionnez vos images gratuitement. 100% privé, tout reste dans votre navigateur.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://compress-photos.com">
    <meta property="og:locale" content="fr_FR">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="https://compress-photos.com">
    <meta name="theme-color" content="#f97316">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6334950560277808" crossorigin="anonymous"></script>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "CompressPhotos",
      "url": "https://compress-photos.com",
      "description": "Compresseur, convertisseur et redimensionneur d'images en ligne gratuit. PNG, JPG, WebP. 100% privé.",
      "applicationCategory": "MultimediaApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
      "browserRequirements": "Requires JavaScript"
    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
  </html>

  ==========================================================
  PARTIE 8 — FICHIERS PUBLICS                                                                                                                                                                                                                                                                                ===============    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
  </html>

  ==========================================================
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
  </html>

  ==========================================================
  PARTIE 8 — FICHIERS PUBLICS                                                                                                                                                                                                                                                                                ==========================================================

  ### public/ads.txt
  google.com, pub-6334950560277808, DIRECT, f08c47fec0942fa0

  ### public/robots.txt
  User-agent: *
  Allow: /
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
  </html>

  ==========================================================
  PARTIE 8 — FICHIERS PUBLICS                                                                                                                                                                                                                                                                                ==========================================================

  ### public/ads.txt
  google.com, pub-6334950560277808, DIRECT, f08c47fec0942fa0

  ### public/robots.txt
  User-agent: *
  Allow: /
  ==========================================================
  PARTIE 8 — FICHIERS PUBLICS                                                                                                                                                                                                                                                                                ==========================================================

  ### public/ads.txt
  google.com, pub-6334950560277808, DIRECT, f08c47fec0942fa0

  ### public/robots.txt
  User-agent: *
  Allow: /
  Sitemap: https://compress-photos.com/sitemap.xml

  ### public/sitemap.xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">                                                                                                                                                                                                                                                 <url>        
      <loc>https://compress-photos.com</loc>
      <lastmod>2026-04-01</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>

  ### public/robots.txt
  User-agent: *
  Allow: /
  Sitemap: https://compress-photos.com/sitemap.xml

  ### public/sitemap.xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">                                                                                                                                                                                                                                                 <url>        
      <loc>https://compress-photos.com</loc>
      <lastmod>2026-04-01</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
    </url>
  </urlset>

  Sitemap: https://compress-photos.com/sitemap.xml

  ### public/sitemap.xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">                                                                                                                                                                                                                                                 <url>        
      <loc>https://compress-photos.com</loc>
      <lastmod>2026-04-01</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
    </url>
  </urlset>

      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
    </url>
  </urlset>

  ### public/favicon.svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f97316"/>                                                                                                                                                                                                                                                                   <stop off  ### public/favicon.svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f97316"/>                                                                                                                                                                                                                                                                   <stop offset="100%" stop-color="#ec4899"/>
      </linearGradient>
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f97316"/>                                                                                                                                                                                                                                                                   <stop offset="100%" stop-color="#ec4899"/>
      </linearGradient>
    </defs>
set="100%" stop-color="#ec4899"/>
      </linearGradient>
    </defs>
    <rect width="100" height="100" rx="20" fill="#050a18"/>
    </defs>
    <rect width="100" height="100" rx="20" fill="#050a18"/>
    <rect width="100" height="100" rx="20" fill="#050a18"/>
    <path d="M25 65 L40 45 L50 55 L65 35 L75 50 L75 70 L25 70Z" fill="url(#g)" opacity="0.8"/>
    <circle cx="38" cy="35" r="7" fill="url(#g)" opacity="0.6"/>
  </svg>
  ==========================================================
  PARTIE 9 — SEO CONTENT (SeoContent.jsx) — MINIMUM 2500 MOTS
  ==========================================================

  Ce composant est CRITIQUE pour l'approbation AdSense. Il doit contenir un ÉNORME bloc de contenu textuel unique et utile. Place-le APRÈS les outils et Results, AVANT le Footer, avec un séparateur visuel (border-t border-[#1e293b] mt-16 pt-12).
                                                                                                                                                                                                                                                                                                             Conteneur : max-w-3xl mx-auto px-4

  Style :
  - h2 : text-xl font-bold text-white mt-10 mb-3 (premier h2 : text-2xl)
  - h3 : text-base font-semibold text-slate-200 mt-6 mb-2
  - p : text-slate-400 leading-relaxed mb-4 text-sm

  CONTENU COMPLET À INCLURE (tout ce texte doit être dans le composant, mot pour mot) :

  [SECTION 1]
  <h2>Compresseur d'images en ligne gratuit — CompressPhotos</h2>                                                                                                                                                                                                                                            <p>CompressPhotos est un outil en ligne 100% gratuit qui vous permet de compresser, convertir et redimensionner vos images directement dans votre navigateur web. Contrairement aux autres services en ligne, aucune de vos images n'est envoyée sur un serveur distant. Tout le traitement se fait
  localement sur votre appareil grâce aux