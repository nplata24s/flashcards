import './Background.css';

export function Background() {
  return (
    <div className="background" aria-hidden="true">
      <div className="background__aurora background__aurora--1" />
      <div className="background__aurora background__aurora--2" />
      <div className="background__aurora background__aurora--3" />
      <div className="background__orb background__orb--1" />
      <div className="background__orb background__orb--2" />
    </div>
  );
}
