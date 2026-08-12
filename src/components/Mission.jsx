import missionPhoto from '../assets/mission-photo.png';

export default function Mission() {
  return (
    <section id="about" className="mission">
      <div className="mission-inner">
        <img src={missionPhoto} alt="Priyanshu Singh working" className="mission-photo" />
        <div className="mission-text">
          <h2 className="intro-headline">Hi! I'm Priyanshu</h2>
          <p className="intro-subline">
            A curious and ambitious person who enjoys learning, exploring new
            ideas, and understanding how things work.
          </p>
          <p>
            I value honesty, meaningful relationships, independence, and
            continuous growth. I enjoy thoughtful conversations, learning
            from people and experiences, and stepping outside my comfort
            zone. I'm still figuring out who I want to become, and I'm
            enjoying the journey along the way.
          </p>
        </div>
      </div>
    </section>
  );
}
