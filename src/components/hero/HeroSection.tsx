import HeroGreeting from "./HeroGreeting";
import HeroNetwork from "./HeroNetwork";
import HeroCallouts from "./HeroCallouts";
import "./hero.css";
import "./hero-portrait.css";

export default function HeroSection() {
  return (
    <section className="poster-hero">
      <HeroNetwork />

      <div className="poster-stage">
        <div className="poster-content">
          <HeroGreeting />
        </div>

        <HeroCallouts />
      </div>
    </section>
  );
}