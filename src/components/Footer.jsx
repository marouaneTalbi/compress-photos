export default function Footer({ t }) {
  return (
    <footer className="text-center mt-16 mb-8 text-xs text-slate-600">
      <p>Fait avec ♥ — {t.footer.privacy}</p>
      <p className="mt-2">
        {t.footer.also}{' '}
        <a
          href="https://clean-mytext.com"
          className="text-orange-400 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.footer.textCleaner} → clean-mytext.com
        </a>
      </p>
      <p className="mt-2">{t.footer.rights}</p>
    </footer>
  );
}
