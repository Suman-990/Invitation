import canopy from '../assets/countdown/swing-floral-canopy.webp';
import couple from '../assets/countdown/swing-couple.webp';
import pillar from '../assets/countdown/swing-pillar.webp';
import './WeddingSwing.css';

export default function WeddingSwing() {
  return (
    <div className="wedding-swing" role="img" aria-label="Watercolor illustration of the bride and groom on a flower-covered swing">
      <img className="wedding-swing-pillar wedding-swing-pillar--left" src={pillar} alt="" />
      <img className="wedding-swing-pillar wedding-swing-pillar--right" src={pillar} alt="" />
      <img className="wedding-swing-seat" src={couple} alt="" width="736" height="736" />
      <img className="wedding-swing-canopy" src={canopy} alt="" width="736" height="736" />
    </div>
  );
}
