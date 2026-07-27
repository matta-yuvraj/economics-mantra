import { useEffect, useState } from 'react';
import { Navbar, Ticker } from './components/Navbar';
import { Hero, StatsBand } from './components/Hero';
import { Courses, Methodology, WhyUs } from './components/Courses';
import { Results } from './components/Results';
import { PdfBank } from './components/PdfBank';
import { Videos } from './components/Videos';
import { Mentor, Testimonials } from './components/Mentor';
import { Inquiry } from './components/Inquiry';
import { Footer, FloatingWidgets } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('em-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('em-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="min-h-screen font-sans">
      <CustomCursor />
      <Ticker />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <StatsBand />
        <WhyUs />
        <Courses />
        <Results />
        <PdfBank />
        <Methodology />
        <Videos />
        <Mentor />
        <Testimonials />
        <Inquiry />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}
