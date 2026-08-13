import heroPhoto from '../assets/hero-headphones.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-arch" />
        <span className="hero-dots hero-dots-top" />
        <span className="hero-dots hero-dots-bottom" />
        <span className="hero-wave" />
      </div>
      <div className="hero-text">
        {lang === 'hi' ? (
          <h1>
            {t('hero.name1')}
            <br />
            {t('hero.name2')}
            <span className="hero-with">{t('hero.with')}</span>
            {t('hero.line1')}
            <br />
            {t('hero.line2')}
          </h1>
        ) : (
          <h1>
            {t('hero.line1')}
            <br />
            {t('hero.line2')}
            <span className="hero-with">{t('hero.with')}</span>
            {t('hero.name1')}
            <br />
            {t('hero.name2')}
          </h1>
        )}
      </div>
      <img src={heroPhoto} alt="Priyanshu Singh" className="hero-photo" />
    </section>
  );
}
