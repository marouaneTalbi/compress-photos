import fs from 'fs';
import path from 'path';

const html = fs.readFileSync(path.resolve('dist/index.html'), 'utf-8');

const seoContent = `
<div id="seo-static-content" style="position:absolute;left:-9999px;">
<h1>Compresseur d'images en ligne gratuit — CompressPhotos</h1>
<p>CompressPhotos est un outil en ligne 100% gratuit qui vous permet de compresser, convertir et redimensionner vos images directement dans votre navigateur web. Contrairement aux autres services en ligne, aucune de vos images n'est envoyée sur un serveur distant. Tout le traitement se fait localement sur votre appareil grâce aux technologies modernes de JavaScript et aux API natives du navigateur.</p>

<h2>Pourquoi compresser ses images ?</h2>
<p>La compression d'images est une étape cruciale dans de nombreuses situations. Sur le web, des images trop lourdes ralentissent considérablement le chargement des pages, ce qui nuit à l'expérience utilisateur et au référencement naturel (SEO) de votre site. Google prend en compte la vitesse de chargement comme critère de classement, et des images optimisées peuvent faire une différence significative dans votre positionnement dans les résultats de recherche.</p>

<h2>Comment compresser une image en ligne ?</h2>
<p>Compresser vos images avec CompressPhotos est simple et rapide. Glissez-déposez vos images dans la zone prévue, ajustez le curseur de qualité (80% est recommandé), et cliquez sur Compresser. Vos images seront réduites de 50 à 80% sans perte visible de qualité. Si vous avez plusieurs images, elles seront compressées ensemble et téléchargeables en ZIP.</p>

<h2>Convertir des images : PNG, JPG, WebP</h2>
<p>Chaque format d'image a ses avantages. Le JPG est idéal pour les photographies. Le PNG est parfait pour les logos et captures d'écran avec transparence. Le WebP offre une compression 25 à 35% meilleure que le JPG. CompressPhotos vous permet de convertir entre ces formats en un clic.</p>

<h2>Redimensionner une image en ligne</h2>
<p>Changez les dimensions de vos images en quelques clics. Préservez les proportions automatiquement ou définissez des dimensions personnalisées. Utilisez nos presets rapides pour les résolutions courantes : 1080p, 720p, 50% ou 75% de la taille originale.</p>

<h2>Confidentialité et sécurité</h2>
<p>Toutes les opérations sont effectuées localement dans votre navigateur. Aucune image n'est envoyée à un serveur. Vos fichiers restent privés et sécurisés. CompressPhotos est 100% gratuit, sans inscription et sans limite d'utilisation.</p>

<h2>Comment réduire la taille d'une photo pour l'envoyer par email</h2>
<p>La plupart des services de messagerie limitent la taille des pièces jointes à 25 mégaoctets. Pour résoudre ce problème, compressez vos photos à 80% de qualité avec CompressPhotos et redimensionnez-les à 1920x1080 pixels maximum. Le format JPG est recommandé pour les photos par email.</p>

<h2>Quel format d'image choisir : JPG, PNG ou WebP ?</h2>
<p>Le JPG est le roi des photographies avec une excellente compression. Le PNG est idéal pour les images nécessitant une qualité parfaite ou de la transparence. Le WebP combine le meilleur des deux avec une taille 25-35% inférieure au JPG. En résumé : JPG pour les photos, PNG pour les logos, WebP pour le web.</p>

<h2>Optimiser les images pour accélérer votre site web</h2>
<p>Les images représentent 50 à 70% du poids d'une page web. Compressez toutes vos images à 75-80% de qualité, choisissez le WebP, et redimensionnez aux dimensions réelles d'affichage. Vérifiez votre score sur Google PageSpeed Insights.</p>

<h2>Compresser des photos sur iPhone et Android</h2>
<p>CompressPhotos fonctionne directement dans le navigateur de votre téléphone. Aucune application à installer. Ouvrez compress-photos.com, sélectionnez vos photos, compressez et téléchargez. Simple et rapide.</p>

<h2>Questions fréquentes</h2>
<h3>Mes images sont-elles envoyées sur un serveur ?</h3>
<p>Non. Tout se fait dans votre navigateur. Aucune donnée ne quitte votre appareil.</p>
<h3>Quelle qualité de compression choisir ?</h3>
<p>80% offre le meilleur compromis qualité/taille pour la plupart des usages.</p>
<h3>Quels formats sont supportés ?</h3>
<p>JPEG, PNG, WebP, GIF, BMP et TIFF en entrée. JPG, PNG et WebP en sortie.</p>
<h3>Est-ce vraiment gratuit ?</h3>
<p>Oui, 100% gratuit, sans inscription, sans limite.</p>

<h2>À propos de CompressPhotos</h2>
<p>CompressPhotos fait partie d'une famille d'outils web gratuits : clean-mytext.com pour nettoyer du texte, generate-mypassword.com pour générer des mots de passe sécurisés. Chaque outil fonctionne dans votre navigateur, sans envoyer de données sur un serveur.</p>
</div>
`;

const newHtml = html.replace('</body>', seoContent + '</body>');
fs.writeFileSync(path.resolve('dist/index.html'), newHtml);
console.log('SEO content injected into dist/index.html');
