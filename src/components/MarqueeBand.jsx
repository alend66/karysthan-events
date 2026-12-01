import React from 'react';

const ROW_ONE = [
  { text: 'Make Yours Dreams Happen', style: 'marquee-solid' },
  { text: 'Malabar Dum', style: 'marquee-outline' },
  { text: 'Duck Mappas', style: 'marquee-solid' },
  { text: 'Sealed in Copper', style: 'marquee-outline' },
  { text: 'Royal Kerala Sadhya', style: 'marquee-solid' },
  { text: 'Live Counters', style: 'marquee-outline' },
];

const ROW_TWO = [
  { text: 'Irinjalakuda', style: 'marquee-amber' },
  { text: 'Avittathur', style: 'marquee-outline' },
  { text: 'Nadan Beef & Porotta', style: 'marquee-amber' },
  { text: 'Exotic Herbal Tea Bar', style: 'marquee-outline' },
  { text: 'Palada Payasam', style: 'marquee-amber' },
  { text: 'കാര്യസ്ഥൻ', style: 'marquee-amber ml-script' },
];

export default function MarqueeBand() {
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-row marquee-left">
        {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
          <span key={idx} className="marquee-item">
            <span className={item.style}>{item.text}</span>
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>

      <div className="marquee-row marquee-right">
        {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
          <span key={idx} className="marquee-item">
            <span className={item.style}>{item.text}</span>
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
