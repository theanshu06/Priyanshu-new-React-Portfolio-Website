const experiences = [
  {
    company: 'Persistence Labs',
    role: 'Software Developer Intern',
    duration: 'May 2023 – Jul 2023',
    points: [
      'Developed Python scripts for data manipulation and automation, utilizing Pandas and NumPy to process and analyze structured datasets efficiently.',
      'Strengthened programming and analytical skills by building efficient solutions for data processing, laying the foundation for advanced data analytics and business intelligence projects.',
    ],
  },
  {
    company: 'Primathon Technology',
    role: 'Software Developer Intern (Data Analytics)',
    duration: 'Aug 2023 – Oct 2023',
    points: [
      'Performed exploratory data analysis on business datasets to uncover trends and generate actionable insights for strategic decision-making.',
      'Improved data quality through validation, analysis, and problem-solving, ensuring accurate reporting and supporting effective project execution.',
    ],
  },
  {
    company: 'BytePX',
    role: 'Data Analyst',
    duration: 'Nov 2024 – Aug 2025',
    points: [
      'Performed data cleaning, transformation, and analysis for manufacturing and business datasets, ensuring high data accuracy and delivering reliable insights for client decision-making.',
      'Built analytical solutions and reports by working with structured datasets, improving reporting consistency and supporting business operations through data-driven insights.',
      'Developed a personalized AI chatbot for a leading banking client, enhancing customer interactions through intelligent query handling.',
    ],
  },
  {
    company: 'Aetos Digilog',
    role: 'Data Analyst',
    duration: 'Aug 2025 – Present',
    points: [
      'Owned the complete analytics pipeline from Warehouse Management System (WMS) data ingestion to business insights, delivering end-to-end reporting solutions for supply chain operations.',
      'Collaborated with cross-functional stakeholders to gather business requirements, define KPIs, and translate operational needs into scalable analytics solutions.',
      'Designed, developed, and maintained end-to-end dashboard pipelines using Power BI and Tableau, providing real-time visibility into inventory, warehouse operations, order fulfillment, and logistics performance.',
      'Extracted, transformed, validated, and analyzed large datasets using SQL, Snowflake, and Excel, ensuring high data quality and reliable reporting.',
      'Built interactive dashboards and automated reports that enabled business teams to monitor KPIs, identify operational bottlenecks, and support data-driven strategic decision-making.',
    ],
  },
];

export default function Career() {
  return (
    <section id="career" className="career-page">
      <div className="career-intro">
        <h1>My Career</h1>
        <p>
          From my first internship to where I am today — here's how I grew from a
          software developer intern into a data analyst.
        </p>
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
