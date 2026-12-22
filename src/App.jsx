import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Topics from './components/Topics';
import Footer from './components/Footer';
import { getContent } from './portfolioData';

export default function App() {
  const [language, setLanguage] = useState('fr');

  useEffect(() => {
    const meta = getContent(language, 'meta');
    document.title = meta.title;
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [language]);

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <About language={language} />
      <Topics language={language} />
      <Footer language={language} />
      <Analytics />
    </div>
  );
}
