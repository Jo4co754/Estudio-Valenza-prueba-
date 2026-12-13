/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ApproachSection } from './components/ApproachSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import type { ProjectItem } from './utils/validation';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(undefined);

  function handleRequestEstimate(project: ProjectItem) {
    setSelectedProject(null);
    setPrefilledSubject(project.subjectOption);
    const contactEl = document.getElementById('contacto');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <ProjectsSection onInspectProject={setSelectedProject} />
        <ApproachSection />
        <ContactSection prefilledSubject={prefilledSubject} />
      </main>
      <Footer />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestEstimate={handleRequestEstimate}
      />
    </div>
  );
}
