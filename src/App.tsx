import {useState} from 'react';
import {MotionConfig, motion} from 'motion/react';
import {LoadingScreen} from './components/LoadingScreen';
import {CustomCursor} from './components/CustomCursor';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {EducationSection} from './components/EducationSection';
import {SkillsSection} from './components/SkillsSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeSection} from './components/ResumeSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {PORTFOLIO_PROFILE} from './data/portfolioData';

const MARQUEE_ITEMS = [
  'Web Development',
  'Artificial Intelligence & Machine Learning',
  'React & Modern JavaScript',
  'Problem Solving',
  'Continuous Learning',
  'Software Engineering',
];

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleDownloadResume = () => {
    if (PORTFOLIO_PROFILE.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_PROFILE.resumePdfUrl;
      link.download = 'Nikhil_Joshva_T_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-zinc-100">
        {!loadingDone && (
          <LoadingScreen onComplete={() => setLoadingDone(true)} />
        )}

        <CustomCursor />
        <Navbar />

        <motion.main
          initial={{opacity: 0}}
          animate={{opacity: loadingDone ? 1 : 0.99}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="no-print">
            <HeroSection onDownloadResume={handleDownloadResume} />

            {/* Subtle Editorial Marquee Divider */}
            <div
              aria-hidden="true"
              className="overflow-hidden border-y border-white/[0.06] bg-[#08080d] py-3.5"
            >
              <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium tracking-wider text-zinc-400">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="h-1 w-1 rounded-full bg-violet-400/70" />
                  </span>
                ))}
              </div>
            </div>

            <AboutSection />
            <EducationSection />
            <SkillsSection />
            <ProjectsSection />
          </div>
          <ResumeSection
            isModalOpen={resumeModalOpen}
            onOpenModal={() => setResumeModalOpen(true)}
            onCloseModal={() => setResumeModalOpen(false)}
          />
          <div className="no-print">
            <ContactSection />
          </div>
        </motion.main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
