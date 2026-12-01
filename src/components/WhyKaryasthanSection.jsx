import React from 'react';
import { ShieldCheck, MapPin } from 'lucide-react';
import { BRAND, EXECUTION_STANDARDS, SERVICE_AREAS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function WhyKaryasthanSection() {
  const [sectionRef, visible] = useReveal(0.06);

  return (
    <section id="about" ref={sectionRef} className="why-section">
      <div className="container">
        <div className={`menu-head-row reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">05</span> — KITCHEN STANDARDS &amp; COVERAGE · ഞങ്ങളെക്കുറിച്ച്
            </div>
            <h2 className="section-title">
              Simple process, honest <br />
              <span className="editorial-italic">Kerala hospitality.</span>
            </h2>
          </div>

          <p className="reels-sub">
            Rooted in Avittathur, Irinjalakuda — preparing whole-spice Malabar dishes fresh in
            our own kitchen and serving across Thrissur, Angamaly, Kochi, and Palakkad.
          </p>
        </div>

        <div className="standards-grid">
          {EXECUTION_STANDARDS.map((item) => (
            <div key={item.num} className="standard-card">
              <span className="mono-eyebrow mono-accent" style={{ fontSize: '0.64rem' }}>
                <ShieldCheck size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                STANDARD {item.num}
              </span>
              <h3 className="standard-title">{item.title}</h3>
              <p className="standard-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="why-areas-bar">
          <div className="why-areas-label">
            <MapPin size={14} color="#e8a838" />
            <span>KERALA SERVICE REGIONS · {BRAND.branches.toUpperCase()}</span>
          </div>
          <div className="why-areas-chips">
            {SERVICE_AREAS.map((city) => (
              <span key={city} className="why-city-chip">
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
