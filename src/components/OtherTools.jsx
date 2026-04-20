const tools = [
  {
    name: 'clean-mytext.com',
    href: 'https://clean-mytext.com',
    titleFR: 'Nettoyeur de texte en ligne',
    titleEN: 'Online Text Cleaner',
    descFR: 'Nettoyez, formatez et transformez vos textes en un clic. Supprimez les espaces superflus, corrigez la mise en forme, convertissez la casse et bien plus encore — sans envoyer vos données sur un serveur.',
    descEN: 'Clean, format, and transform your text in one click. Remove extra spaces, fix formatting, convert case, and much more — without sending your data to a server.',
  },
  {
    name: 'convert-myfile.com',
    href: 'https://convert-myfile.com',
    titleFR: 'Convertisseur de fichiers gratuit',
    titleEN: 'Free File Converter',
    descFR: 'Convertissez vos fichiers entre des dizaines de formats différents directement dans votre navigateur. Documents, images, audio — tout se passe localement sur votre appareil, en toute confidentialité.',
    descEN: 'Convert your files between dozens of different formats directly in your browser. Documents, images, audio — everything happens locally on your device, in complete privacy.',
  },
  {
    name: 'generate-mypassword.com',
    href: 'https://generate-mypassword.com',
    titleFR: 'Générateur de mots de passe sécurisés',
    titleEN: 'Secure Password Generator',
    descFR: 'Générez des mots de passe forts et uniques pour protéger vos comptes en ligne. Paramétrez la longueur, les caractères spéciaux, les chiffres — et copiez en un clic sans aucun stockage côté serveur.',
    descEN: 'Generate strong, unique passwords to protect your online accounts. Set length, special characters, numbers — and copy in one click with no server-side storage.',
  },
];

export default function OtherTools({ lang }) {
  const title = lang === 'en' ? 'Our other free tools' : 'Nos autres outils gratuits';

  return (
    <div className="max-w-3xl mx-auto px-4 mt-16">
      <h2 className="text-xl font-bold text-white mb-6">{title}</h2>
      <div className="flex flex-col gap-4">
        {tools.map((tool) => (
          <a
            key={tool.name}
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-[#1e293b] rounded-xl px-5 py-4 hover:border-orange-500/30 hover:bg-[#0c1222]/50 transition group"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-orange-400 group-hover:underline">
                {lang === 'en' ? tool.titleEN : tool.titleFR}
              </span>
              <span className="text-xs text-slate-600">— {tool.name}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              {lang === 'en' ? tool.descEN : tool.descFR}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
