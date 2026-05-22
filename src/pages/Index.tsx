
import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturedDestinations from '@/components/FeaturedDestinations';
import TravelGuides from '@/components/TravelGuides';
import TourPackages from '@/components/TourPackages';
import BookingSearch from '@/components/BookingSearch';
import FlightSearch from '@/components/FlightSearch';
import LocalExperiences from '@/components/LocalExperiences';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedDestinations />
        <TravelGuides />
        <TourPackages />
        <BookingSearch />
        <FlightSearch />
        <LocalExperiences />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
