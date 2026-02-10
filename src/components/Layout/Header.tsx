import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { Language } from '../../i18n/types.ts';
import { defaultConfig } from '../../config/restaurant.ts';
import './Header.css';

export function Header() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === Language.ES ? Language.EN : Language.ES);
  };

  return (
    <header className="header">
      <button className="header__lang-toggle" onClick={toggleLanguage}>
        {language.toUpperCase()}
      </button>
      <span className="header__logo">{defaultConfig.name}</span>
      <div className="header__user-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M4 20c0-3.3 2.7-6 6-6h4c3.3 0 6 2.7 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </header>
  );
}
