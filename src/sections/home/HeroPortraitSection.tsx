import HeroPortrait from "@/components/hero/HeroPortrait";
import HeroTypography from "@/components/hero/HeroTypography";
import HeroActions from "@/components/hero/HeroActions";
import "./hero-portrait-section.css";

export default function HeroPortraitSection() {
  return (
    <section
      className="home-portrait-section"
      aria-label="Introduction and portrait of Rehan Shaikh"
    >
      <div className="home-portrait-layout">
        <div className="home-portrait-visual">
          <HeroPortrait />
        </div>

        <div className="home-portrait-content">
          <HeroTypography />
          <HeroActions />
        </div>
      </div>
    </section>
  );
}