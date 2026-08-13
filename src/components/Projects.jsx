import { Link } from 'react-router-dom';
import logisticsDashboard from '../assets/projects/logistics-dashboard.png';
import coldChainDashboard from '../assets/projects/cold-chain-dashboard.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import TiltCard from './TiltCard.jsx';

const images = [logisticsDashboard, coldChainDashboard];

export default function Projects() {
  const { t } = useLanguage();
  const projects = t('projects.items');

  return (
    <section id="projects" className="projects">
      <h2>{t('projects.heading')}</h2>
      <p className="projects-intro">{t('projects.intro')}</p>
      <div className="project-list">
        {projects.map((project, i) => (
          <TiltCard className="project-card" key={project.title} maxTilt={4}>
            <div className="project-image">
              <img src={images[i]} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </TiltCard>
        ))}
      </div>
      <Link to="/work" className="projects-more-link">
        {t('projects.seeMore')}
      </Link>
    </section>
  );
}
