import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroShowcase from './components/HeroShowcase';
import ConciergeStrip from './components/ConciergeStrip';
import ServicesSection from './components/ServicesSection';
import MenuSection from './components/MenuSection';
import PackagesSection from './components/PackagesSection';
import ReelsGallerySection from './components/ReelsGallerySection';
import WhyKaryasthanSection from './components/WhyKaryasthanSection';
import FaqSection from './components/FaqSection';
import ContactFooter from './components/ContactFooter';
import BookingModal from './components/BookingModal';

const SHORTLIST_STORAGE_KEY = 'karyasthan_shortlist_v1';

export default function App() {
  const [activeMenuCategory, setActiveMenuCategory] = useState('BIRIYANI & RICE');
  const [activePackageIntent, setActivePackageIntent] = useState('all');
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
  const [, setReelModalOpen] = useState(false);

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
        <HeroShowcase
          onSelectMenuCategory={setActiveMenuCategory}
          onSelectIntent={setActivePackageIntent}
          onOpenBooking={handleOpenBooking}
        />
        <ConciergeStrip onBookTasting={handleBookTasting} />
        <ServicesSection onSelectService={handleConfigurePackage} />
        <MenuSection
          activeCategory={activeMenuCategory}
          onChangeCategory={setActiveMenuCategory}
          shortlist={shortlist}
          onToggleShortlist={toggleShortlist}
          onOpenBooking={handleOpenBooking}
        />
        <PackagesSection
          activeIntent={activePackageIntent}
          onChangeIntent={setActivePackageIntent}
          onConfigurePackage={handleConfigurePackage}
        />
        <ReelsGallerySection onModalChange={setReelModalOpen} />
        <WhyKaryasthanSection />
        <FaqSection />
      </main>

      <ContactFooter onOpenBooking={handleOpenBooking} />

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
