import { useLanguage } from '../../i18n/LanguageContext.tsx';
import './Footer.css';

export function Footer() {
  const { translations } = useLanguage();

  return (
    <footer className="footer">
      <span className="footer__branding">
        {translations.common.poweredBy} <strong className="footer__brand-name">MEITRE</strong>
      </span>
      <a href="#" className="footer__privacy-link">
        {translations.common.privacyPolicy}
      </a>
    </footer>
  );
}
