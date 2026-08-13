import { useState, useEffect, useRef } from 'react';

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
  const pointerStartX = useRef(null);
  const dragging = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = quotes[index];

  function goTo(i) {
    setIndex(((i % quotes.length) + quotes.length) % quotes.length);
  }
  const goPrev = () => goTo(index - 1);
  const goNext = () => goTo(index + 1);

  function handlePointerDown(e) {
    pointerStartX.current = e.clientX;
    dragging.current = true;
  }
  function handlePointerUp(e) {
    if (!dragging.current || pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
    dragging.current = false;
    pointerStartX.current = null;
  }
  function handlePointerLeave() {
    dragging.current = false;
    pointerStartX.current = null;
  }

  return (
    <section className="quote">
      <div
        className="quote-slider"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      >
        <button type="button" className="quote-arrow quote-arrow-prev" onClick={goPrev} aria-label="Previous quote">
          ‹
        </button>
        <div className="quote-slide-track">
          <blockquote key={index} className="quote-fade">"{current.text}"</blockquote>
          <cite key={`cite-${index}`} className="quote-fade">— {current.source}</cite>
        </div>
        <button type="button" className="quote-arrow quote-arrow-next" onClick={goNext} aria-label="Next quote">
          ›
        </button>
      </div>
      <div className="quote-dots">
        {quotes.map((q, i) => (
          <button
            key={q.source}
            type="button"
            className={`quote-dot ${i === index ? 'active' : ''}`}
            aria-label={`Show quote ${i + 1}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
