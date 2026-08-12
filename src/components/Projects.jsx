import { Link } from 'react-router-dom';
import logisticsDashboard from '../assets/projects/logistics-dashboard.png';
import coldChainDashboard from '../assets/projects/cold-chain-dashboard.png';

const projects = [
  {
    title: 'Logistics Dashboard',
    description:
      'Built the full pipeline end to end — from capturing raw order and shipment records, through cleaning and transforming the data, to this Power BI dashboard tracking orders, quantity, and customers across regions, with category-split flow analysis and shipping-mode breakdowns by month.',
    image: logisticsDashboard,
  },
  {
    title: 'Cold Chain Monitoring Dashboard',
    description:
      'Built the full pipeline end to end — from recording live temperature and humidity readings off cold-storage assets, through processing and alerting logic, to this real-time dashboard showing compliance percentage, active alerts, and violation tracking per device.',
    image: coldChainDashboard,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects &amp; Dashboards</h2>
      <p className="projects-intro">A few things I've built and shared on LinkedIn.</p>
      <div className="project-list">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Link to="/work" className="projects-more-link">
        See more of my work →
      </Link>
    </section>
  );
}
