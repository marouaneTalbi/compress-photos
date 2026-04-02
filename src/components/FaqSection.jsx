import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqFR = [
  {
    q: "Mes images sont-elles envoyées sur un serveur ?",
    a: "Non, absolument pas. Toutes les opérations de compression, conversion et redimensionnement s'effectuent directement dans votre navigateur, sur votre appareil. Vos images ne quittent jamais votre ordinateur ou smartphone. CompressPhotos ne collecte, ne stocke et ne transfère aucune image."
  },
  {
    q: "Combien d'images puis-je compresser en même temps ?",
    a: "Il n'y a pas de limite officielle au nombre d'images que vous pouvez traiter simultanément. Vous pouvez importer des dizaines d'images en une seule fois et les traiter en lot. Les performances dépendent principalement de la puissance de votre appareil et de la taille des images."
  },
  {
    q: "Quelle qualité de compression dois-je choisir ?",
    a: "Pour la plupart des usages web, une qualité de 75 à 85% offre un excellent compromis entre qualité visuelle et taille de fichier. Pour des images destinées à être partagées par email ou sur les réseaux sociaux, 70-80% est souvent suffisant. Pour des impressions ou une utilisation professionnelle, restez au-dessus de 85%."
  },
  {
    q: "Quels formats d'images sont supportés ?",
    a: "CompressPhotos supporte les formats les plus courants : JPEG, PNG, WebP, GIF, BMP et TIFF en entrée. Pour la conversion, vous pouvez exporter vers JPEG, PNG ou WebP. Le format WebP est particulièrement recommandé pour les images web car il offre la meilleure compression."
  },
  {
    q: "Comment télécharger plusieurs images compressées ?",
    a: "Après avoir traité vos images, cliquez sur le bouton 'Télécharger tout'. Si vous avez traité plusieurs images, elles seront automatiquement regroupées dans un fichier ZIP. Si vous n'avez traité qu'une seule image, elle sera téléchargée directement."
  },
  {
    q: "La compression d'images dégrade-t-elle vraiment la qualité ?",
    a: "À des niveaux de qualité supérieurs à 75%, la dégradation est généralement imperceptible à l'œil nu. La compression avec perte supprime des données que l'œil humain ne perçoit pas, notamment les détails dans les zones de haute fréquence. Pour une utilisation sur le web ou sur les réseaux sociaux, cette légère dégradation est tout à fait acceptable."
  },
  {
    q: "Puis-je utiliser CompressPhotos sur mobile ?",
    a: "Oui ! CompressPhotos est entièrement responsive et fonctionne parfaitement sur smartphones et tablettes. Vous pouvez importer des images depuis votre galerie photo, les compresser, et les télécharger directement depuis votre appareil mobile."
  },
  {
    q: "Quelle est la différence entre JPEG, PNG et WebP ?",
    a: "JPEG est idéal pour les photographies avec beaucoup de couleurs et nuances. PNG est préférable pour les images avec de la transparence, des textes, ou des zones de couleur unie (logos, captures d'écran). WebP est un format moderne qui combine les avantages des deux : meilleure compression, support de la transparence, compatible avec tous les navigateurs modernes."
  }
];

const faqEN = [
  {
    q: "Are my images sent to a server?",
    a: "No, absolutely not. All compression, conversion, and resizing operations are performed directly in your browser, on your device. Your images never leave your computer or smartphone. CompressPhotos does not collect, store, or transfer any images."
  },
  {
    q: "How many images can I compress at once?",
    a: "There is no official limit to the number of images you can process simultaneously. You can import dozens of images at once and process them in batch. Performance mainly depends on your device's power and image sizes."
  },
  {
    q: "What compression quality should I choose?",
    a: "For most web uses, 75 to 85% quality offers an excellent trade-off between visual quality and file size. For images to be shared by email or on social media, 70-80% is often sufficient. For prints or professional use, stay above 85%."
  },
  {
    q: "What image formats are supported?",
    a: "CompressPhotos supports the most common formats: JPEG, PNG, WebP, GIF, BMP, and TIFF as input. For conversion, you can export to JPEG, PNG, or WebP. WebP is particularly recommended for web images as it offers the best compression."
  },
  {
    q: "How do I download multiple compressed images?",
    a: "After processing your images, click the 'Download all' button. If you processed multiple images, they will automatically be grouped into a ZIP file. If you only processed one image, it will be downloaded directly."
  },
  {
    q: "Does image compression really degrade quality?",
    a: "At quality levels above 75%, degradation is generally imperceptible to the naked eye. Lossy compression removes data that the human eye doesn't perceive. For web or social media use, this slight degradation is perfectly acceptable."
  },
  {
    q: "Can I use CompressPhotos on mobile?",
    a: "Yes! CompressPhotos is fully responsive and works perfectly on smartphones and tablets. You can import images from your photo gallery, compress them, and download them directly from your mobile device."
  },
  {
    q: "What is the difference between JPEG, PNG, and WebP?",
    a: "JPEG is ideal for photographs with many colors and gradients. PNG is better for images with transparency, text, or solid color areas (logos, screenshots). WebP is a modern format combining the advantages of both: better compression, transparency support, compatible with all modern browsers."
  }
];

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-[#1e293b] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-5 py-4 text-left hover:bg-[#0c1222]/50 transition"
      >
        <span className="text-sm font-semibold text-slate-200 pr-4">{item.q}</span>
        <ChevronDown
          className={`text-slate-500 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          size={16}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="px-5 pb-4 text-sm text-slate-400 leading-relaxed">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection({ lang }) {
  const faqs = lang === 'en' ? faqEN : faqFR;
  const title = lang === 'en' ? 'Frequently Asked Questions' : 'Questions fréquentes';

  return (
    <div className="max-w-3xl mx-auto px-4 mt-16 mb-8">
      <h2 className="text-xl font-bold text-white mb-6">{title}</h2>
      <div className="flex flex-col gap-3">
        {faqs.map((item, i) => (
          <FaqItem key={i} item={item} />
        ))}
      </div>
    </div>
  );
}
