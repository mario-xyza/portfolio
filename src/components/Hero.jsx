import './Hero.css';

function Hero({texts}) {
  return (
    <section id="inicio" className="hero-container">
      <div className="hero-collage" aria-hidden="true">
        <div className="zine-accordion">
          <div className="zine-panel zine-panel-one">
            <div className="zine-copy zine-copy-top" />
            <svg className="zine-sketch zine-sketch-orbit" viewBox="0 0 120 120">
              <path d="M18 78C24 34 80 18 101 47C119 72 81 105 48 96C22 89 27 54 52 42C73 32 96 49 90 68C84 87 53 89 46 71C40 55 58 47 70 54" />
              <circle cx="70" cy="54" r="6" />
              <circle cx="18" cy="78" r="3" />
            </svg>
            <div className="zine-copy zine-copy-bottom" />
          </div>

          <div className="zine-panel zine-panel-two">
            <svg className="zine-sketch zine-sketch-route" viewBox="0 0 120 140">
              <path d="M18 118C20 93 48 96 48 72C48 49 86 55 91 29" />
              <path className="zine-sketch-dashed" d="M13 126L25 112L18 100M84 36L92 27L100 39" />
              <circle cx="48" cy="72" r="9" />
            </svg>
            <div className="zine-copy zine-copy-middle" />
            <div className="zine-swatch" />
          </div>

          <div className="zine-panel zine-panel-three">
            <div className="zine-copy zine-copy-top" />
            <svg className="zine-sketch zine-sketch-joint" viewBox="0 0 140 120">
              <path d="M20 94L53 73L76 35L112 54" />
              <path d="M51 76L72 86L91 60" />
              <circle cx="20" cy="94" r="8" />
              <circle cx="53" cy="73" r="10" />
              <circle cx="76" cy="35" r="7" />
              <circle cx="112" cy="54" r="5" />
            </svg>
            <div className="zine-copy zine-copy-bottom" />
          </div>

          <div className="zine-panel zine-panel-four">
            <div className="zine-copy zine-copy-top" />
            <svg className="zine-sketch zine-sketch-frame" viewBox="0 0 120 120">
              <path d="M20 38V20H38M82 20H100V38M100 82V100H82M38 100H20V82" />
              <path d="M31 67C44 39 78 37 91 66C74 88 48 90 31 67Z" />
              <circle cx="61" cy="65" r="12" />
              <path d="M61 45V85M41 65H81" />
            </svg>
            <div className="zine-copy zine-copy-bottom" />
          </div>

          <div className="zine-panel zine-panel-five">
            <div className="zine-copy zine-copy-top" />
            <div className="zine-halftone" />
            <svg className="zine-sketch zine-sketch-signal" viewBox="0 0 120 90">
              <path d="M10 62C23 62 23 28 36 28C49 28 49 70 62 70C75 70 75 38 88 38C101 38 101 56 114 56" />
              <path d="M10 77H114" />
            </svg>
            <div className="zine-copy zine-copy-bottom" />
          </div>
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-content">
          <div className="hero-title" role="heading" aria-level="1">
            <span>Jesús</span>
            <span>Morales</span>
          </div>
          <p className="hero-subtitle">{texts.subtitle}</p>
          <p className="hero-stack">
            <span>{texts.stackLabel}</span>
            Java · Python · C++ · React
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;