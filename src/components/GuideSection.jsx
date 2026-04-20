const stepsFR = [
  {
    num: '1',
    title: 'Importez vos images',
    desc: 'Glissez-déposez vos fichiers directement dans la zone prévue, ou cliquez pour ouvrir votre explorateur de fichiers. Vous pouvez importer plusieurs images simultanément. Formats acceptés : JPEG, PNG, WebP, GIF, BMP, TIFF.',
  },
  {
    num: '2',
    title: 'Choisissez un mode',
    desc: 'Sélectionnez l\'opération souhaitée : Compression pour réduire le poids du fichier, Conversion pour changer le format (JPG, PNG, WebP), ou Redimensionnement pour modifier les dimensions en pixels.',
  },
  {
    num: '3',
    title: 'Ajustez les paramètres',
    desc: 'Pour la compression, réglez le curseur de qualité selon vos besoins (80% est recommandé pour un excellent compromis). Pour le redimensionnement, entrez les dimensions cibles en pixels ou utilisez les presets disponibles.',
  },
  {
    num: '4',
    title: 'Lancez le traitement',
    desc: 'Cliquez sur le bouton correspondant à votre mode (Compresser, Convertir ou Redimensionner). Le traitement s\'effectue entièrement dans votre navigateur — vos images ne quittent jamais votre appareil.',
  },
  {
    num: '5',
    title: 'Téléchargez vos fichiers',
    desc: 'Une fois le traitement terminé, téléchargez chaque image individuellement ou cliquez sur "Télécharger tout" pour récupérer l\'ensemble de vos fichiers dans une archive ZIP en un seul clic.',
  },
];

const stepsEN = [
  {
    num: '1',
    title: 'Import your images',
    desc: 'Drag and drop your files directly into the upload area, or click to open your file browser. You can import multiple images at once. Accepted formats: JPEG, PNG, WebP, GIF, BMP, TIFF.',
  },
  {
    num: '2',
    title: 'Choose a mode',
    desc: 'Select the desired operation: Compression to reduce file size, Conversion to change format (JPG, PNG, WebP), or Resize to modify pixel dimensions.',
  },
  {
    num: '3',
    title: 'Adjust settings',
    desc: 'For compression, adjust the quality slider to your needs (80% is recommended for an excellent trade-off). For resizing, enter target dimensions in pixels or use the available presets.',
  },
  {
    num: '4',
    title: 'Start processing',
    desc: 'Click the button matching your selected mode (Compress, Convert, or Resize). Processing happens entirely in your browser — your images never leave your device.',
  },
  {
    num: '5',
    title: 'Download your files',
    desc: 'Once processing is complete, download each image individually or click "Download all" to get all your files in a single ZIP archive with one click.',
  },
];

export default function GuideSection({ lang }) {
  const steps = lang === 'en' ? stepsEN : stepsFR;
  const title = lang === 'en' ? 'How to use CompressPhotos' : 'Comment utiliser CompressPhotos';

  return (
    <div className="max-w-3xl mx-auto px-4 mt-16">
      <h2 className="text-xl font-bold text-white mb-8">{title}</h2>
      <div className="flex flex-col gap-6">
        {steps.map((step) => (
          <div key={step.num} className="flex gap-5 items-start">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
              <span className="text-orange-400 font-bold text-sm">{step.num}</span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-1">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-3">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
