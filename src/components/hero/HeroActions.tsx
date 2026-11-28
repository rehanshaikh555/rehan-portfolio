export default function HeroActions() {
  return (
    <nav className="hero-actions" aria-label="Explore portfolio">
      <a className="hero-action hero-action--primary" href="#projects">
        Explore selected work
        <span aria-hidden="true">↗</span>
      </a>

      <a className="hero-action hero-action--secondary" href="#intro">
        Discover my approach
        <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
