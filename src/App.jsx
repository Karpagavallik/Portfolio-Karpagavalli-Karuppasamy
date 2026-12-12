import React, { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutTimelineSection from './components/AboutTimelineSection';
import EducationSection from './components/EducationSection';
import ProjectUniverseSection from './components/ProjectUniverseSection';
import SkillsConstellationSection from './components/SkillsConstellationSection';
import AchievementsExperienceSection from './components/AchievementsExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080910] text-slate-100">
        <CustomCursor />
        <LoadingScreen onComplete={() => setIntroDone(true)} />

        {/* Subtle ambient film overlay */}
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-0"
        />

        <Navbar />

        <motion.main
          id="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: introDone ? 1 : 0.99 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <HeroSection />
          <AboutTimelineSection />
          <EducationSection />
          <ProjectUniverseSection />
          <SkillsConstellationSection />
          <AchievementsExperienceSection />
          <ContactSection />
        </motion.main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
