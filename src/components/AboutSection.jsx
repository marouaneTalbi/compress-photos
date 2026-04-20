export default function AboutSection({ lang }) {
  if (lang === 'en') return <AboutEN />;
  return <AboutFR />;
}

function AboutFR() {
  return (
    <div className="max-w-3xl mx-auto px-4 mt-16 mb-8">
      <h2 className="text-xl font-bold text-white mb-4">À propos de CompressPhotos</h2>
      <p className="text-sm text-gray-400 leading-relaxed mb-3">
        CompressPhotos fait partie d'une suite d'outils web gratuits conçus avec une philosophie commune : traiter vos données localement, dans votre navigateur, sans jamais les envoyer sur un serveur. Que vous compressiez des images avec CompressPhotos, nettoyiez du texte avec{' '}
        <a href="https://clean-mytext.com" target="_blank" rel="noopener" className="text-orange-400 hover:underline">clean-mytext.com</a>,
        {' '}convertiez des fichiers avec{' '}
        <a href="https://convert-myfile.com" target="_blank" rel="noopener" className="text-orange-400 hover:underline">convert-myfile.com</a>,
        {' '}ou génériez des mots de passe sécurisés avec{' '}
        <a href="https://generate-mypassword.com" target="_blank" rel="noopener" className="text-orange-400 hover:underline">generate-mypassword.com</a>
        {' '}pour protéger vos comptes en ligne — chaque outil est conçu avec le même souci de simplicité, de performance et de respect de votre vie privée.
      </p>
      <p className="text-sm text-gray-400 leading-relaxed mb-3">
        Nous croyons que les outils essentiels du quotidien devraient être gratuits et accessibles à tous. C'est pourquoi CompressPhotos ne requiert aucune inscription, ne fixe aucune limite d'utilisation, et ne monétise pas vos données. L'outil est et restera entièrement gratuit.
      </p>
    </div>
  );
}

function AboutEN() {
  return (
    <div className="max-w-3xl mx-auto px-4 mt-16 mb-8">
      <h2 className="text-xl font-bold text-white mb-4">About CompressPhotos</h2>
      <p className="text-sm text-gray-400 leading-relaxed mb-3">
        CompressPhotos is part of a suite of free web tools built around a shared philosophy: process your data locally, in your browser, without ever sending it to a server. Whether you compress images with CompressPhotos, clean text with{' '}
        <a href="https://clean-mytext.com" target="_blank" rel="noopener" className="text-orange-400 hover:underline">clean-mytext.com</a>,
        {' '}convert files with{' '}
        <a href="https://convert-myfile.com" target="_blank" rel="noopener" className="text-orange-400 hover:underline">convert-myfile.com</a>,
        {' '}or generate secure passwords with{' '}
        <a href="https://generate-mypassword.com" target="_blank" rel="noopener" className="text-orange-400 hover:underline">generate-mypassword.com</a>
        {' '}to protect your online accounts — each tool is built with the same focus on simplicity, performance, and respect for your privacy.
      </p>
      <p className="text-sm text-gray-400 leading-relaxed mb-3">
        We believe that essential everyday tools should be free and accessible to everyone. That's why CompressPhotos requires no sign-up, sets no usage limits, and does not monetize your data. The tool is and will always remain completely free.
      </p>
    </div>
  );
}
