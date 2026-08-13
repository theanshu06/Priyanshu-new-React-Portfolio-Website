import { useState, useEffect } from 'react';
import dhandhaArt from '../assets/dhandha-nyoliwala.png';
import yjhdPoster from '../assets/yeh-jawaani-hai-deewani.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';

// Paste your Apps Script Web App URL here (see apps-script/README-live-widgets.md).
const ENDPOINT = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';

function useLiveData(action, intervalMs = 30000) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!ENDPOINT || ENDPOINT.startsWith('PASTE_')) return;

    let cancelled = false;
    async function fetchData() {
      try {
        const res = await fetch(`${ENDPOINT}?action=${action}`);
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) setData(null);
      }
    }

    fetchData();
    const timer = setInterval(fetchData, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [action, intervalMs]);

  return data;
}

const fallbackListening = { track: 'Dhandha', artist: 'Nyoliwala', art: dhandhaArt };
const fallbackWatching = { title: 'Yeh Jawaani Hai Deewani', year: '2013', art: yjhdPoster };

export default function NowPlaying() {
  const { t } = useLanguage();
  const nowPlaying = useLiveData('now_playing');
  const watching = useLiveData('watching');

  const notConfigured = !ENDPOINT || ENDPOINT.startsWith('PASTE_');

  return (
    <section id="now" className="now-playing">
      <h2>{t('nowPlaying.heading')}</h2>
      <p className="now-playing-intro">{t('nowPlaying.intro')}</p>

      <div className="now-cards">
        <div className="now-card">
          <span className="now-label">{t('nowPlaying.listeningLabel')}</span>
          {notConfigured ? (
            <p className="now-track">
              <img src={fallbackListening.art} alt="" className="now-art" />
              <span>
                <strong>{fallbackListening.track}</strong>
                <br />
                {fallbackListening.artist}
              </span>
            </p>
          ) : nowPlaying && nowPlaying.isPlaying ? (
            <a className="now-track" href={nowPlaying.url} target="_blank" rel="noopener noreferrer">
              {nowPlaying.albumArt && <img src={nowPlaying.albumArt} alt="" className="now-art" />}
              <span>
                <strong>{nowPlaying.track}</strong>
                <br />
                {nowPlaying.artist}
              </span>
            </a>
          ) : (
            <p className="now-empty">{t('nowPlaying.notListening')}</p>
          )}
        </div>

        <div className="now-card">
          <span className="now-label">{t('nowPlaying.watchingLabel')}</span>
          {notConfigured ? (
            <p className="now-track">
              <img src={fallbackWatching.art} alt="" className="now-art" />
              <span>
                <strong>{fallbackWatching.title}</strong>
                <br />
                {fallbackWatching.year}
              </span>
            </p>
          ) : watching && watching.isWatching ? (
            <p className="now-track">
              <strong>{watching.title}</strong>
              <br />
              {watching.type === 'movie' ? watching.year : watching.episode}
            </p>
          ) : (
            <p className="now-empty">{t('nowPlaying.notWatching')}</p>
          )}
        </div>
      </div>
    </section>
  );
}
