import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ImportantDates from './components/ImportantDates';
import Tracks from './components/Tracks';
import Speakers from './components/Speakers';
import Committee from './components/Committee';
import Registration from './components/Registration';
import CallForPapers from './components/CallForPapers';
import Sponsors from './components/Sponsors';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <ImportantDates />
      <Tracks />
      <Speakers />
      <Committee />
      <Registration />
      <CallForPapers />
      <Sponsors />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;