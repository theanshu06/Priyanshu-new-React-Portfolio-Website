import missionPhoto from '../assets/mission-photo.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Mission() {
  const { t } = useLanguage();

  return (
    <section id="about" className="mission">
      <div className="mission-inner">
        <img src={missionPhoto} alt="Priyanshu Singh working" className="mission-photo" />
        <div className="mission-text">
          <h2 className="intro-headline">{t('mission.greeting')}</h2>
          <p className="intro-subline">{t('mission.subline')}</p>
          <p>{t('mission.body')}</p>
        </div>
      </div>
    </section>
  );
}
