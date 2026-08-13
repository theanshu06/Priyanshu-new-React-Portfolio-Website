import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Projects from './components/Projects';
import Skills from './components/Skills';
import NowPlaying from './components/NowPlaying';
import Articles from './components/Articles';
import Library from './components/Library';
import Quote from './components/Quote';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Reveal from './components/Reveal';
import Career from './pages/Career';
import Work from './pages/Work';
import './App.css';

function Home() {
  return (
    <>
      <Hero />
      <Reveal><Mission /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><NowPlaying /></Reveal>
      <Reveal><Articles /></Reveal>
      <Reveal><Library /></Reveal>
      <Reveal><Quote /></Reveal>
      <Reveal><Contact /></Reveal>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="site" data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career" element={<Career />} />
        <Route path="/work" element={<Work />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
