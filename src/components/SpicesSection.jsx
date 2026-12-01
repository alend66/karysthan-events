import React from 'react';
import { ELEVEN_SPICES } from '../data/cateringData';

export default function SpicesSection() {
  return (
    <section id="spices" className="spices-section">
      <div className="container">
        <div className="spices-layout">
          <div className="spices-sticky">
            <div className="mono-eyebrow">
              <span className="mono-accent">04</span> — IN THE URULI
            </div>
            <h2 className="section-title">
              Eleven Kerala <br />
              <span className="editorial-italic">flavours.</span> Fresh <br />
              every feast.
            </h2>

            <div className="spices-macro-wrap">
              <img
                src="/images/editorial-spices-float.jpg"
                alt="Eleven whole Kerala spices floating in smoke"
                loading="lazy"
              />
            </div>
          </div>

          <div className="spices-list">
            {ELEVEN_SPICES.map((spice) => (
              <div key={spice.num} className="spice-row">
                <span className="spice-num">{spice.num}</span>
                <div>
                  <h3 className="spice-name">{spice.name}</h3>
                  <span className="spice-ml">{spice.malayalam}</span>
                </div>
                <p className="spice-note">{spice.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
