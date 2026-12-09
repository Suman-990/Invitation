import brideFamily from '../assets/families/Minimal Family portrait; gift idea Custom family portrait; illustrated portrait ORDER NOW.jpeg';
import groomFamily from '../assets/families/_ (2).jpeg';
import crest from '../assets/families/crest.webp';
import './FamiliesSection.css';

export default function FamiliesSection() {
  return (
    <section className="families-section" id="families" aria-labelledby="families-title">
      <div className="families-corner families-corner--left" aria-hidden="true" />
      <div className="families-corner families-corner--right" aria-hidden="true" />

      <header className="families-heading">
        <h2 id="families-title">Meet the Bride &amp; Groom’s Family</h2>
        <p>Meet the people whose love brought us here.</p>
      </header>

      <div className="families-list">
        <article className="families-card families-card--bride">
          <div className="families-portrait">
            <img src={brideFamily} alt="Illustrated portrait of the bride’s family" loading="lazy" width="736" height="736" />
          </div>
          <div className="families-card-copy">
            <div className="families-card-text">
              <h3>The Bride’s Family</h3>
              <p>With gentle encouragement and a home full of warmth, they’ve cheered her on through every new beginning.</p>
            </div>
          </div>
        </article>

        <article className="families-card families-card--groom">
          <div className="families-portrait">
            <img src={groomFamily} alt="Illustrated portrait of the groom’s family" loading="lazy" width="736" height="736" />
          </div>
          <div className="families-card-copy">
            <div className="families-card-text">
              <h3>The Groom’s Family</h3>
              <p>Through shared laughter, steady support, and countless little acts of love, they’ve been by his side at every step.</p>
            </div>
          </div>
        </article>
      </div>

      <img className="families-crest" src={crest} alt="" loading="lazy" />
    </section>
  );
}
