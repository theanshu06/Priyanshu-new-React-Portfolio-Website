import atomicHabits from '../assets/books/atomic-habits.jpg';
import subtleArt from '../assets/books/subtle-art.jpg';
import gandhiAutobiography from '../assets/books/gandhi-autobiography.jpg';
import meinKampf from '../assets/books/mein-kampf.png';
import whyIAmAnAtheist from '../assets/books/why-i-am-an-atheist.png';
import kyunJaunElia from '../assets/books/kyun-jaun-elia.png';
import everythingIsFucked from '../assets/books/everything-is-fucked.png';
import deewarMeinKhidki from '../assets/books/deewar-mein-khidki.png';
import sarkariChai from '../assets/books/sarkari-chai.png';
import doglapan from '../assets/books/doglapan.jpg';
import cantHurtMe from '../assets/books/cant-hurt-me.jpg';
import ananda from '../assets/books/ananda-acharya-prashant.png';
import samay from '../assets/books/samay-acharya-prashant.png';
import discoveryOfIndia from '../assets/books/discovery-of-india.jpg';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import TiltCard from './TiltCard.jsx';

const books = [
  { title: 'Atomic Habits', author: 'James Clear', cover: atomicHabits },
  { title: "The Subtle Art of Not Giving a F*ck", author: 'Mark Manson', cover: subtleArt },
  { title: 'Everything Is F*cked: A Book About Hope', author: 'Mark Manson', cover: everythingIsFucked },
  { title: 'My Experiments with Truth', author: 'Mahatma Gandhi', cover: gandhiAutobiography },
  { title: 'Doglapan', author: 'Ashneer Grover', cover: doglapan },
  { title: "Can't Hurt Me", author: 'David Goggins', cover: cantHurtMe },
  { title: 'सरकारी चाय के लिए', author: 'Prem Shankar Charana', cover: sarkariChai },
  { title: 'दीवार में एक खिड़की रहती थी', author: 'Vinod Kumar Shukla', cover: deewarMeinKhidki },
  { title: 'क्यूँ', author: 'Jaun Elia', cover: kyunJaunElia },
  { title: 'Why I Am an Atheist', author: 'Bhagat Singh', cover: whyIAmAnAtheist },
  { title: 'Mein Kampf', author: 'Adolf Hitler', cover: meinKampf },
  { title: 'Ananda', author: 'Acharya Prashant', cover: ananda },
  { title: 'Samay', author: 'Acharya Prashant', cover: samay },
  { title: 'The Discovery of India', author: 'Jawaharlal Nehru', cover: discoveryOfIndia },
];

export default function Library() {
  const { t } = useLanguage();

  return (
    <section id="library" className="library">
      <div className="library-inner">
        <h2>{t('library.heading')}</h2>
        <p>{t('library.intro')}</p>
        <div className="book-grid">
          {books.map((book) => (
            <div className="book-card" key={book.title}>
              <TiltCard className="book-cover" maxTilt={10}>
                {book.cover ? (
                  <img src={book.cover} alt={book.title} />
                ) : (
                  <span className="book-cover-title">{book.title}</span>
                )}
              </TiltCard>
              <p className="book-title">{book.title}</p>
              {book.author && <p className="book-author">{book.author}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
