import HeroSection from '@/components/home/HeroSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import SkillsSection from '@/components/home/SkillsSection';
import PageTransition from '@/components/layout/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <div className="space-y-24 md:space-y-32 lg:space-y-48">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
      </div>
    </PageTransition>
  );
}
