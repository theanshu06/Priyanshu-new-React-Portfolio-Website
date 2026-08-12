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
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <p className="skills-intro">Tools and technologies I work with.</p>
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
        Download Resume ↓
      </a>
    </section>
  );
}
