const interviews = [
  "Conversation with a Naukri.com & Zomato investor on building for the long term",
  "DLF's real estate journey — a conversation on scale and vision",
  "A political leader's take on public service and leadership",
  "India's newest B2B Unicorn — the Moglix founder shares his story",
  "Hero Electric on building sustainable mobility in India",
  "More interviews coming soon",
];

export default function Interviews() {
  return (
    <section id="blog" className="interviews">
      <h2>Interviews &amp; Blogs</h2>
      <div className="card-grid">
        {interviews.map((title) => (
          <div className="card" key={title}>
            <div className="thumb" />
            <p>{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
