import { useState, useEffect } from 'react';

const quotes = [
  {
    text: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    source: 'Atomic Habits — James Clear',
  },
  {
    text: 'The desire for more positive experience is itself a negative experience.',
    source: "The Subtle Art of Not Giving a F*ck — Mark Manson",
  },
  {
    text: "It is unwise to be too sure of one's own wisdom.",
    source: 'My Experiments with Truth — Mahatma Gandhi',
  },
  {
    text: 'You are in danger of living a life so comfortable and soft, that you will die without ever realizing your true potential.',
    source: "Can't Hurt Me — David Goggins",
  },
  {
    text: 'The people, and not the individuals, make history.',
    source: 'Why I Am an Atheist — Bhagat Singh',
  },
  {
    text: 'India is a geographical and economic entity, a cultural unity amidst diversity, a bundle of contradictions held together by strong but invisible threads.',
    source: 'The Discovery of India — Jawaharlal Nehru',
  },
];

export default function Quote() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = quotes[index];

  return (
    <section className="quote">
      <blockquote key={index} className="quote-fade">"{current.text}"</blockquote>
      <cite key={`cite-${index}`} className="quote-fade">— {current.source}</cite>
      <div className="quote-dots">
        {quotes.map((q, i) => (
          <button
            key={q.source}
            type="button"
            className={`quote-dot ${i === index ? 'active' : ''}`}
            aria-label={`Show quote ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
