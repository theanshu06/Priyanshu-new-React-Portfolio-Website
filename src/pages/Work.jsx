const highlights = [
  {
    title: 'Supply Chain & Dashboarding',
    tag: 'Aetos Digilog',
    description:
      "The bulk of my depth here comes from Aetos — going beyond just building dashboards to understanding pipeline architecture, real-time monitoring, and the KPIs that actually drive warehouse and logistics decisions end to end.",
  },
  {
    title: 'AI, RAG & LLMs',
    tag: 'BytePX',
    description:
      'Worked alongside a team building a personalized AI chatbot for a banking client, which gave me hands-on exposure to Retrieval-Augmented Generation (RAG) and how LLMs get wired into real products.',
  },
  {
    title: 'Freelance Web Development',
    tag: 'Independent',
    description:
      'Design and build websites independently as a freelancer on the side, working end to end from front-end implementation to deployment — including this portfolio.',
  },
  {
    title: 'Speaking & Training',
    tag: 'FD Academy',
    description:
      'Delivered a Data Analyst training session for FD Academy, an international academy based in Nigeria, walking their students through practical, real-world data analysis skills.',
  },
];

export default function Work() {
  return (
    <section id="work" className="work-page">
      <div className="work-intro">
        <h1>Beyond the Dashboards</h1>
        <p>
          A closer look at the work and skills that don't fit neatly into two project
          cards on the homepage.
        </p>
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
