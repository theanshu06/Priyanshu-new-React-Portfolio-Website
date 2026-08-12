const articles = [
  'Family Business vs. Own Career — Part 1',
  'Family Business vs. Own Career — Part 2',
  'Finding Business Mentors — Part 1',
  'Finding Business Mentors — Part 2',
];

export default function Articles() {
  return (
    <section className="articles">
      <h2>Articles</h2>
      <div className="card-grid two-col">
        {articles.map((title) => (
          <div className="card" key={title}>
            <p>{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
