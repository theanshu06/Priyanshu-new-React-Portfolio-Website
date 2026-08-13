import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Career() {
  const { t } = useLanguage();
  const experiences = t('career.experiences');

  return (
    <section id="career" className="career-page">
      <div className="career-intro">
        <h1>{t('career.heading')}</h1>
        <p>{t('career.intro')}</p>
      </div>
      <div className="career-timeline">
        {experiences.map((exp) => (
          <div className="career-item" key={exp.company}>
            <div className="career-item-marker" aria-hidden="true" />
            <div className="career-item-content">
              <h3>{exp.company}</h3>
              <p className="career-role">{exp.role}</p>
              <p className="career-duration">{exp.duration}</p>
              <ul>
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
