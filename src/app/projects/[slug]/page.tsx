import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import ProjectSlideshow from '@/components/projects/ProjectSlideshow';
import PageTransition from '@/components/layout/PageTransition';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <article className="max-w-4xl mx-auto">
          <header className="mb-8 md:mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">{project.title}</h1>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {project.skills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </header>

          <div className="mb-8 md:mb-12">
            <ProjectSlideshow images={project.images} dataAiHint={project.dataAiHint} />
          </div>

          <div className="prose prose-invert prose-lg max-w-none mx-auto">
            <p className="lead text-xl text-muted-foreground">{project.description}</p>
          </div>
        </article>
      </div>
    </PageTransition>
  );
}
