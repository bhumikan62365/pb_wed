import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { Skills } from './components/Skills';
import { Toast } from './components/Toast';

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleLinkedInPlaceholder = useCallback(() => {
    showToast(
      'LinkedIn profile URL is an editable placeholder. Add your URL in src/data/portfolio.ts.'
    );
  }, [showToast]);

  const handleDemoUnavailable = useCallback(
    (projectTitle: string) => {
      showToast(
        `Opened project overview for ${projectTitle}. Configure liveDemoUrl in src/data/portfolio.ts when deployed.`
      );
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07080B] text-zinc-100 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero onLinkedInPlaceholderClick={handleLinkedInPlaceholder} />
          <About />
          <Education />
          <Skills />
          <Projects onDemoUnavailable={handleDemoUnavailable} />
          <Certifications />
          <Achievements />
          <ResumeSection />
          <Contact
            onNotify={showToast}
            onLinkedInPlaceholderClick={handleLinkedInPlaceholder}
          />
        </main>
        <Footer onLinkedInPlaceholderClick={handleLinkedInPlaceholder} />
        <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
      </div>
    </MotionConfig>
  );
}
