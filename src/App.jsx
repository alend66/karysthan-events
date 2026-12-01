import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroShowcase from './components/HeroShowcase';
import ConciergeStrip from './components/ConciergeStrip';
import MarqueeBand from './components/MarqueeBand';
import ManifestoSection from './components/ManifestoSection';
import ProcessSection from './components/ProcessSection';
import HandiBreakSection from './components/HandiBreakSection';
import ReelsGallerySection from './components/ReelsGallerySection';
import SpicesSection from './components/SpicesSection';
import MenuSection from './components/MenuSection';
import PackagesSection from './components/PackagesSection';
import GheeInterlude from './components/GheeInterlude';
import FaqSection from './components/FaqSection';
import ContactFooter from './components/ContactFooter';
import BookingModal from './components/BookingModal';
import DeliveryVanRoad from './components/DeliveryVanRoad';

const SHORTLIST_STORAGE_KEY = 'karyasthan_shortlist_v1';

export default function App() {
  const [activeMenuCategory, setActiveMenuCategory] = useState('BIRIYANI & RICE');
  const [shortlist, setShortlist] = useState(() => {
    try {
      const saved = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState(null);
  const [reelModalOpen, setReelModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [shortlist]);

  const toggleShortlist = (dishName) => {
    setShortlist((prev) =>
      prev.includes(dishName) ? prev.filter((item) => item !== dishName) : [...prev, dishName]
    );
  };

  const clearShortlist = () => setShortlist([]);

  const handleOpenBooking = () => {
    setBookingOpen(true);
  };

  const handleConfigurePackage = (preset) => {
    setBookingPreset({ ...preset, _ts: Date.now() });
    setBookingOpen(true);
  };

  const handleBookTasting = () => {
    setBookingPreset({
      packageName: 'Avittathur Kitchen Tasting',
      eventType: 'Wedding Reception',
      guests: '300 - 500',
      addons: ['Request Kitchen Tasting'],
      _ts: Date.now(),
    });
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar
        shortlistCount={shortlist.length}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <HeroShowcase onSelectMenuCategory={setActiveMenuCategory} />
        <ConciergeStrip onBookTasting={handleBookTasting} />
        <MarqueeBand />
        <ManifestoSection />
        <ProcessSection />
        <HandiBreakSection />
        <ReelsGallerySection onModalChange={setReelModalOpen} />
        <SpicesSection />
        <MenuSection
          activeCategory={activeMenuCategory}
          onChangeCategory={setActiveMenuCategory}
          shortlist={shortlist}
          onToggleShortlist={toggleShortlist}
          onOpenBooking={handleOpenBooking}
        />
        <PackagesSection onConfigurePackage={handleConfigurePackage} />
        <GheeInterlude />
        <FaqSection />
      </main>

      <ContactFooter onOpenBooking={handleOpenBooking} />

      <DeliveryVanRoad isModalOpen={bookingOpen || reelModalOpen} />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        shortlist={shortlist}
        onRemoveDish={toggleShortlist}
        onClearShortlist={clearShortlist}
        preset={bookingPreset}
      />
    </>
  );
}
