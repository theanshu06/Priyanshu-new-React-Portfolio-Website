import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Quote() {
  const { t } = useLanguage();
  const quotes = t('quote.items');
  const [index, setIndex] = useState(0);
  const pointerStartX = useRef(null);
  const dragging = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  const current = quotes[index] ?? quotes[0];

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
      <div className="quote-progress">
        <div className="quote-progress-bar" key={index} />
      </div>
    </section>
  );
}
