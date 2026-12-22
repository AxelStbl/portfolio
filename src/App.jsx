import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Hero from './components/Hero';
import About from './components/About';
import Topics from './components/Topics';
import Project from './components/Project';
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
    <div className="bg-white text-ink font-sans min-h-screen">
      <Hero language={language} setLanguage={setLanguage} />
      <main>
        <Project language={language} />
        <About language={language} />
        <Topics language={language} />
      </main>
      <Footer language={language} />
      <Analytics />
    </div>
  );
}
