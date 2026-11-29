import React from 'react';
import './InvitationCard.css';

export default function InvitationCard({ isVisible = true }) {
  if (!isVisible) return null;

  return (
    <div className="invitation-card">
      {/* Header */}
      <div className="invite-header">
        <div className="invite-header-line">TOGETHER</div>
        <div className="invite-header-line">WITH THEIR FAMILIES</div>
      </div>

      {/* Bride & Groom Cursive Animated Names */}
      <div className="couple-names-wrap">
        <svg
          className="cursive-name-svg"
          viewBox="0 0 320 50"
          aria-label="Jenifer Smith"
        >
          <text
            x="50%"
            y="70%"
            textAnchor="middle"
            className="cursive-name-text"
          >
            Jenifer Smith
          </text>
        </svg>

        <span className="and-divider">and</span>

        <svg
          className="cursive-name-svg"
          viewBox="0 0 320 50"
          aria-label="Stephen Marthin"
        >
          <text
            x="50%"
            y="70%"
            textAnchor="middle"
            className="cursive-name-text"
            style={{ animationDelay: '0.4s' }}
          >
            Stephen Marthin
          </text>
        </svg>
      </div>

      {/* Ceremony Request */}
      <div className="invite-callout">
        <p>REQUEST THE PLEASURE OF YOUR COMPANY</p>
        <p>AT THE CEREMONY OF THEIR WEDDING</p>
      </div>

      {/* Date Lockup */}
      <div className="date-lockup">
        <div className="date-side" style={{ textAlign: 'right' }}>
          SATURDAY
        </div>
        <div className="date-divider" />
        <div className="date-center">
          <span className="date-day">24</span>
          <span className="date-month">JULY</span>
        </div>
        <div className="date-divider" />
        <div className="date-side" style={{ textAlign: 'left' }}>
          2029
        </div>
      </div>

      {/* Time */}
      <div className="time-line">AT FIVE O'CLOCK IN THE EVENING</div>

      {/* Venue */}
      <div className="venue-block">
        <div className="venue-name">RED BARN RANCH</div>
        <div className="venue-address">13043 MOUNTAIN HOUSE RD</div>
        <div className="venue-address">HOPLAND CA, 98856</div>
      </div>

      {/* Reception Footer */}
      <div className="reception-line">Reception to Follow</div>
    </div>
  );
}
