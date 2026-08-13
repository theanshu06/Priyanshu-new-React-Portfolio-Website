import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Articles() {
  const { t } = useLanguage();
  const articles = t('articles.items');

  return (
    <section className="articles">
      <h2>{t('articles.heading')}</h2>
      <div className="card-grid two-col">
        {articles.map((title) => (
          <div className="card card-soon" key={title}>
            <p>{title}</p>
            <span className="card-soon-badge">{t('articles.comingSoon')}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
