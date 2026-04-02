export default function SeoContent({ lang }) {
  if (lang === 'en') return <SeoContentEN />;
  return <SeoContentFR />;
}

function SeoContentFR() {
  return (
    <div className="border-t border-[#1e293b] mt-16 pt-12">
      <div className="max-w-3xl mx-auto px-4">

        <h2 className="text-2xl font-bold text-white mb-3">
          Compresseur d'images en ligne gratuit — CompressPhotos
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          CompressPhotos est un outil en ligne 100% gratuit qui vous permet de compresser, convertir et redimensionner vos images directement dans votre navigateur web. Contrairement aux autres services en ligne, aucune de vos images n'est envoyée sur un serveur distant. Tout le traitement se fait localement sur votre appareil grâce aux technologies modernes de JavaScript et aux API natives du navigateur. Cela signifie que vos photos personnelles, vos documents confidentiels et vos images professionnelles restent entièrement privés.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Notre outil supporte tous les formats d'images courants : JPEG, PNG, WebP, GIF, BMP et TIFF. Que vous soyez photographe, développeur web, blogueur, ou simplement quelqu'un qui souhaite réduire la taille de ses photos avant de les envoyer par email, CompressPhotos est fait pour vous. L'interface simple et intuitive vous permet d'obtenir des résultats professionnels en quelques secondes, sans aucune connaissance technique requise.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Pourquoi compresser ses images ?
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          La compression d'images est une étape cruciale dans de nombreuses situations. Sur le web, des images trop lourdes ralentissent considérablement le chargement des pages, ce qui nuit à l'expérience utilisateur et au référencement naturel (SEO) de votre site. Google prend en compte la vitesse de chargement comme critère de classement, et des images optimisées peuvent faire une différence significative dans votre positionnement dans les résultats de recherche.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Dans la vie quotidienne, compresser ses images permet d'économiser de l'espace de stockage sur votre téléphone ou votre ordinateur, de réduire la taille des pièces jointes dans vos emails, et de partager plus facilement vos photos sur les réseaux sociaux. Les appareils photo modernes et les smartphones produisent des images de très haute résolution qui peuvent facilement dépasser 5 à 10 Mo par photo. En compressant ces images, vous pouvez souvent réduire leur taille de 70 à 90% tout en conservant une qualité visuelle excellente.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Comment fonctionne la compression d'images ?
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Il existe deux types principaux de compression d'images : la compression sans perte (lossless) et la compression avec perte (lossy). La compression sans perte préserve toutes les données originales de l'image — la qualité est identique à l'original, mais le gain de taille est plus limité. La compression avec perte, en revanche, supprime des données considérées comme non essentielles par l'algorithme, permettant des réductions de taille beaucoup plus importantes au prix d'une légère dégradation de la qualité.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          CompressPhotos utilise des algorithmes avancés de compression pour analyser chaque image et trouver le meilleur équilibre entre qualité et taille. Notre curseur de qualité vous permet de contrôler précisément ce compromis : à 80-90%, la différence avec l'original est imperceptible à l'œil nu, mais la taille du fichier peut être réduite de 50 à 70%. À 60-70%, la réduction est encore plus importante pour des photos destinées au web ou à être partagées en ligne.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Convertir des images : PNG, JPG, WebP
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          La conversion de format d'image est tout aussi importante que la compression. Chaque format a ses avantages et ses cas d'utilisation optimaux. Le format JPEG (ou JPG) est idéal pour les photographies — il offre une excellente compression pour les images avec beaucoup de couleurs et de nuances. Le PNG est parfait pour les images avec des zones de couleur unie, les logos, les captures d'écran, et toutes les images qui nécessitent de la transparence. Le WebP est un format moderne développé par Google qui offre une meilleure compression que JPEG et PNG tout en maintenant une excellente qualité.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Avec CompressPhotos, vous pouvez convertir n'importe quel format d'image vers JPG, PNG ou WebP en un seul clic. Cette fonctionnalité est particulièrement utile pour les développeurs web qui souhaitent migrer leurs images vers le format WebP pour améliorer les performances de leur site, ou pour les designers qui ont besoin de convertir des fichiers PNG en JPEG pour réduire leur taille.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Redimensionner des images pour le web et les réseaux sociaux
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Le redimensionnement d'images est une opération courante pour adapter vos visuels à différents usages. Chaque plateforme a ses propres exigences de dimensions : Instagram préfère des images carrées ou au format 4:5, Twitter recommande des images de 1200×675 pixels, Facebook utilise des dimensions spécifiques pour les photos de couverture et les publications, et les sites web ont leurs propres contraintes selon leur design.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Notre outil de redimensionnement vous permet de définir des dimensions précises en pixels, tout en conservant optionnellement les proportions originales de l'image pour éviter toute déformation. Nous proposons également des presets pratiques : 50%, 75% de la taille originale, 1080p (1920×1080 pixels) et 720p (1280×720 pixels) pour les usages vidéo et multimédias. L'algorithme de rééchantillonnage haute qualité assure que vos images restent nettes et précises après redimensionnement.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Traitement par lots : compressez plusieurs images à la fois
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          L'une des fonctionnalités les plus appréciées de CompressPhotos est le traitement par lots. Vous pouvez importer plusieurs images simultanément et les compresser, convertir ou redimensionner toutes en une seule opération. Une fois le traitement terminé, vous pouvez télécharger toutes les images traitées dans un fichier ZIP en un seul clic. Plus besoin de traiter vos images une par une — gagnez du temps en traitant des dizaines d'images en quelques secondes.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Cette fonctionnalité est particulièrement utile pour les photographes qui souhaitent optimiser l'ensemble d'un album photo, pour les équipes marketing qui préparent des visuels pour différentes plateformes, ou pour les développeurs web qui doivent optimiser toutes les images d'un nouveau projet. Le traitement par lots de CompressPhotos vous fait économiser un temps précieux tout en garantissant une cohérence dans la qualité et les dimensions de vos images.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Confidentialité et sécurité : vos images restent chez vous
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Dans un monde où la confidentialité des données est une préoccupation croissante, CompressPhotos adopte une approche radicalement différente des autres outils en ligne. Contrairement à la plupart des services de compression d'images qui nécessitent l'upload de vos fichiers sur leurs serveurs, notre outil fonctionne entièrement dans votre navigateur. Toutes les opérations — compression, conversion, redimensionnement — sont effectuées localement sur votre appareil.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Cela signifie que vos images ne quittent jamais votre appareil. Que ce soit des photos personnelles, des documents confidentiels, des images de produits commerciaux, ou tout autre contenu sensible, vous pouvez utiliser CompressPhotos en toute sérénité. Nous ne stockons aucune image, nous ne collectons aucune donnée sur vos fichiers, et nous ne partageons aucune information avec des tiers. Votre vie privée est notre priorité absolue.
        </p>

        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">
          Aucun compte requis, aucune limitation
        </h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          CompressPhotos est et restera toujours 100% gratuit. Pas d'inscription, pas d'abonnement, pas de limite sur le nombre d'images que vous pouvez traiter. Vous pouvez utiliser notre outil autant que vous le souhaitez, quand vous le souhaitez, sans aucune contrainte. Nous croyons que des outils utiles devraient être accessibles à tous, sans barrières.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          CompressPhotos vs. autres outils de compression
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Il existe de nombreux outils de compression d'images en ligne, mais CompressPhotos se distingue sur plusieurs points essentiels. Premièrement, notre approche "tout dans le navigateur" garantit une confidentialité totale que les autres services ne peuvent pas offrir. Deuxièmement, notre interface est conçue pour être à la fois simple pour les débutants et suffisamment puissante pour les utilisateurs avancés. Troisièmement, notre outil est rapide — le traitement se fait directement sur votre appareil, sans délais liés à l'upload et au download de fichiers sur un serveur distant.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Notre outil de compression utilise la bibliothèque browser-image-compression, l'une des plus performantes et des plus maintenues disponibles en JavaScript. Cette bibliothèque utilise des Web Workers pour effectuer la compression en arrière-plan sans bloquer l'interface utilisateur, vous permettant de continuer à utiliser votre navigateur pendant que vos images sont traitées. La qualité des images compressées est comparable, voire supérieure, à celle obtenue avec des applications desktop coûteuses.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Conseils pour optimiser vos images
        </h2>
        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">Pour les photos et images photographiques</h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Pour les photographies (paysages, portraits, événements), le format JPEG avec une qualité de 75-85% offre généralement le meilleur compromis entre qualité et taille. La plupart des gens ne peuvent pas distinguer visuellement une photo JPEG compressée à 80% d'un original non compressé. Pour les images destinées au web, une résolution maximale de 1920 pixels de largeur est généralement suffisante pour les écrans standard, même les plus grands.
        </p>
        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">Pour les logos et graphiques</h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Pour les logos, icônes, captures d'écran et images avec du texte ou des zones de couleur unie, préférez le format PNG. Ce format compresse parfaitement ces types de contenu sans artefacts visuels. Si la taille du fichier est une préoccupation, le format WebP offre souvent des résultats encore meilleurs que PNG pour ce type de contenu tout en supportant la transparence.
        </p>
        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">Pour les images web et les Core Web Vitals</h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Google recommande d'utiliser le format WebP pour toutes les images sur le web, car il offre une meilleure compression que JPEG et PNG. Pour améliorer les scores Largest Contentful Paint (LCP) de votre site, assurez-vous que vos images principales ne dépassent pas 100-200 Ko. Utilisez le format WebP avec une qualité de 80% pour la plupart de vos images web — vous obtiendrez des fichiers significativement plus petits qu'en JPEG tout en maintenant une excellente qualité visuelle.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Accessibilité et compatibilité
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          CompressPhotos est conçu pour fonctionner sur tous les appareils modernes — ordinateurs de bureau, laptops, tablettes et smartphones. Notre interface responsive s'adapte automatiquement à la taille de votre écran pour une expérience optimale quel que soit votre appareil. Le site fonctionne sur tous les navigateurs modernes : Chrome, Firefox, Safari, Edge et Opera.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Aucune installation n'est requise — pas de plugin, pas d'extension, pas d'application à télécharger. Ouvrez simplement votre navigateur, accédez à CompressPhotos, et commencez à optimiser vos images immédiatement. Notre outil est disponible 24h/24, 7j/7, sans interruption de service ni maintenance programmée qui pourrait bloquer votre travail.
        </p>

      </div>
    </div>
  );
}

function SeoContentEN() {
  return (
    <div className="border-t border-[#1e293b] mt-16 pt-12">
      <div className="max-w-3xl mx-auto px-4">

        <h2 className="text-2xl font-bold text-white mb-3">
          Free Online Image Compressor — CompressPhotos
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          CompressPhotos is a 100% free online tool that allows you to compress, convert, and resize your images directly in your web browser. Unlike other online services, none of your images are ever sent to a remote server. All processing happens locally on your device using modern JavaScript technologies and native browser APIs. This means your personal photos, confidential documents, and professional images remain entirely private.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Our tool supports all common image formats: JPEG, PNG, WebP, GIF, BMP, and TIFF. Whether you're a photographer, web developer, blogger, or simply someone who wants to reduce photo sizes before sending them by email, CompressPhotos is made for you. The simple and intuitive interface lets you achieve professional results in seconds, with no technical knowledge required.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Why Compress Your Images?
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Image compression is a crucial step in many situations. On the web, overly large images significantly slow down page loading, which hurts user experience and your website's natural search ranking (SEO). Google takes loading speed into account as a ranking criterion, and optimized images can make a significant difference in your position in search results.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          In everyday life, compressing images helps save storage space on your phone or computer, reduces the size of email attachments, and makes sharing photos on social media easier. Modern cameras and smartphones produce very high-resolution images that can easily exceed 5 to 10 MB per photo. By compressing these images, you can often reduce their size by 70 to 90% while maintaining excellent visual quality.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          How Does Image Compression Work?
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          There are two main types of image compression: lossless and lossy. Lossless compression preserves all original image data — quality is identical to the original, but the size reduction is more limited. Lossy compression, on the other hand, removes data considered non-essential by the algorithm, allowing much greater size reductions at the cost of slight quality degradation.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          CompressPhotos uses advanced compression algorithms to analyze each image and find the best balance between quality and size. Our quality slider lets you precisely control this trade-off: at 80-90%, the difference from the original is imperceptible to the naked eye, but file size can be reduced by 50 to 70%. At 60-70%, the reduction is even greater for photos intended for the web or online sharing.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Convert Images: PNG, JPG, WebP
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Image format conversion is just as important as compression. Each format has its advantages and optimal use cases. JPEG (or JPG) is ideal for photographs — it offers excellent compression for images with many colors and gradients. PNG is perfect for images with solid color areas, logos, screenshots, and all images that require transparency. WebP is a modern format developed by Google that offers better compression than JPEG and PNG while maintaining excellent quality.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          With CompressPhotos, you can convert any image format to JPG, PNG, or WebP with a single click. This feature is particularly useful for web developers who want to migrate their images to WebP format to improve site performance, or for designers who need to convert PNG files to JPEG to reduce their size.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Resize Images for Web and Social Media
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Image resizing is a common operation to adapt your visuals to different uses. Each platform has its own dimension requirements: Instagram prefers square or 4:5 format images, Twitter recommends 1200×675 pixel images, Facebook uses specific dimensions for cover photos and posts, and websites have their own constraints based on their design.
        </p>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Our resizing tool lets you define precise dimensions in pixels, while optionally preserving the original image proportions to avoid distortion. We also offer convenient presets: 50%, 75% of original size, 1080p (1920×1080 pixels) and 720p (1280×720 pixels) for video and multimedia uses. The high-quality resampling algorithm ensures your images remain sharp and crisp after resizing.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Batch Processing: Compress Multiple Images at Once
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          One of the most appreciated features of CompressPhotos is batch processing. You can import multiple images simultaneously and compress, convert, or resize them all in a single operation. Once processing is complete, you can download all processed images in a ZIP file with a single click. No more processing images one by one — save time by processing dozens of images in seconds.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Privacy and Security: Your Images Stay With You
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          In a world where data privacy is a growing concern, CompressPhotos takes a radically different approach from other online tools. Unlike most image compression services that require uploading your files to their servers, our tool works entirely in your browser. All operations — compression, conversion, resizing — are performed locally on your device. Your images never leave your device. We store no images, collect no data about your files, and share no information with third parties.
        </p>

        <h2 className="text-xl font-bold text-white mt-10 mb-3">
          Tips for Optimizing Your Images
        </h2>
        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">For Photos and Photographic Images</h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          For photographs (landscapes, portraits, events), JPEG format with 75-85% quality generally offers the best trade-off between quality and size. Most people cannot visually distinguish a JPEG photo compressed at 80% from an uncompressed original. For web-bound images, a maximum width of 1920 pixels is generally sufficient for standard screens.
        </p>
        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">For Logos and Graphics</h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          For logos, icons, screenshots, and images with text or solid color areas, prefer PNG format. If file size is a concern, WebP often delivers even better results than PNG for this type of content while supporting transparency.
        </p>
        <h3 className="text-base font-semibold text-slate-200 mt-6 mb-2">For Web Images and Core Web Vitals</h3>
        <p className="text-slate-400 leading-relaxed mb-4 text-sm">
          Google recommends using WebP format for all web images, as it offers better compression than JPEG and PNG. To improve your site's Largest Contentful Paint (LCP) scores, ensure your main images don't exceed 100-200 KB. Use WebP format with 80% quality for most of your web images — you'll get significantly smaller files than JPEG while maintaining excellent visual quality.
        </p>

      </div>
    </div>
  );
}
