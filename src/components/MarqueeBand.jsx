import React from 'react';

const ROW_ONE = [
  { text: 'Malabar Dum Biriyani', style: 'marquee-solid' },
  { text: 'Duck Mappas', style: 'marquee-outline' },
  { text: 'Charcoal Tandoori', style: 'marquee-solid' },
  { text: 'Sealed in Copper', style: 'marquee-outline' },
  { text: 'Royal Kerala Sadhya', style: 'marquee-solid' },
  { text: 'Malabar Roast Fish', style: 'marquee-outline' },
];

const ROW_TWO = [
  { text: 'Nadan Beef & Porotta', style: 'marquee-amber' },
  { text: 'Sponge Appam', style: 'marquee-outline' },
  { text: 'Palada Payasam', style: 'marquee-amber' },
  { text: 'Exotic Herbal Tea Bar', style: 'marquee-outline' },
  { text: 'Warm Carrot Halwa', style: 'marquee-amber' },
  { text: 'Paneer Tikka', style: 'marquee-outline' },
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
