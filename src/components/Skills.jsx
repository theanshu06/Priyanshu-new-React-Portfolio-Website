import { useLanguage } from '../i18n/LanguageContext.jsx';

const skills = [
  'Python',
  'SQL',
  'Power BI',
  'Tableau',
  'Snowflake',
  'Advanced Excel',
  'DAX',
  'Power Query',
  'Pandas',
  'NumPy',
  'DBMS',
  'Time Series Analysis',
  'ETL',
  'Data Visualization',
  'React',
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="skills">
      <h2>{t('skills.heading')}</h2>
      <p className="skills-intro">{t('skills.intro')}</p>
      <div className="skills-grid">
        {skills.map((skill) => (
          <span className="skill-badge" key={skill}>{skill}</span>
        ))}
      </div>
      <a
        className="resume-btn"
        href="/Priyanshu_Singh_Resume.pdf"
        download="Priyanshu_Singh_Resume.pdf"
      >
        {t('skills.resumeBtn')}
      </a>
    </section>
  );
}
