import './CurtainReveal.css';

export default function CurtainReveal({ isOpen }) {
  return <div className="curtain-reveal" data-open={isOpen} aria-hidden="true" />;
}
