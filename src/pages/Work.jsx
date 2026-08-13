import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Work() {
  const { t } = useLanguage();
  const highlights = t('work.highlights');

  return (
    <section id="work" className="work-page">
      <div className="work-intro">
        <h1>{t('work.heading')}</h1>
        <p>{t('work.intro')}</p>
      </div>
      <div className="work-grid">
        {highlights.map((item) => (
          <div className="work-card" key={item.title}>
            <span className="work-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
