import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { SpecialsPage } from './pages/SpecialsPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { LocationPage } from './pages/LocationPage';
import { AdminPage } from './pages/AdminPage';

export const App: React.FC = () => {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-charcoal-900 text-warmWhite">
          <Navbar />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/specials" element={<SpecialsPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/reservations" element={<ReservationsPage />} />
              <Route path="/location" element={<LocationPage />} />
              <Route path="/hours-and-location" element={<Navigate to="/location" replace />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <MobileActionBar />
        </div>
      </BrowserRouter>
    </SiteDataProvider>
  );
};

export default App;
