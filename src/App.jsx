import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import NexatechHomeScreen from './pages/NexatechHomeScreen';
import CapabilitiesDetail from './pages/CapabilitiesDetail';
import SpecializedSolutions from './pages/SpecializedSolutions';
import AboutFacilities from './pages/AboutFacilities';
import RFQContact from './pages/RFQContact';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background font-sans text-on-surface flex flex-col">
        <Navbar />
        <div className="pt-20 flex-1 relative w-full">
          <Routes>
            <Route path="/" element={<NexatechHomeScreen />} />
            <Route path="/capabilities" element={<CapabilitiesDetail />} />
            <Route path="/solutions" element={<SpecializedSolutions />} />
            <Route path="/about" element={<AboutFacilities />} />
            <Route path="/contact" element={<RFQContact />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
