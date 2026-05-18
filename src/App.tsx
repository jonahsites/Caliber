/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoCarousel } from './components/LogoCarousel';
import { FleetGrid } from './components/FleetGrid';
import { ProcessSection } from './components/ProcessSection';
import { Features } from './components/Features';
import { ContactAndFAQ } from './components/ContactAndFAQ';
import { Footer } from './components/Footer';
import { FleetPage } from './components/FleetPage';
import { Blog } from './components/Blog';
import { VehicleDetails } from './components/VehicleDetails';
import { Vehicle } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'fleet' | 'blog'>('home');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  return (
    <main className="min-h-screen bg-black overflow-x-hidden selection:bg-gold-500 selection:text-black">
      <Navbar onNavigate={setCurrentPage} />
      
      {currentPage === 'home' && (
        <>
          <Hero />
          <FleetGrid onSelectVehicle={setSelectedVehicle} />
          <LogoCarousel />
          <Features />
          <ProcessSection />
          <ContactAndFAQ />
        </>
      )}
      
      {currentPage === 'fleet' && (
        <FleetPage onSelectVehicle={setSelectedVehicle} />
      )}

      {currentPage === 'blog' && (
        <Blog />
      )}
      
      <Footer onNavigate={setCurrentPage} />

      <VehicleDetails 
        vehicle={selectedVehicle} 
        onClose={() => setSelectedVehicle(null)} 
      />
    </main>
  );
}
