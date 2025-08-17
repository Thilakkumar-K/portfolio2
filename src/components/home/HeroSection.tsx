'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { projects } from '@/lib/data';
import Image from 'next/image';

export default function HeroSection() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="container relative z-10 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-headline mb-4 text-balance bg-clip-text text-transparent bg-gradient-to-b from-foreground via-foreground/80 to-foreground/60">
          Thilak's Digital Canvas
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8 text-balance">
          Full-stack developer crafting innovative web solutions with a focus on AI integration and modern user experiences.
        </p>
        <Button size="lg" asChild>
          <Link href="#projects">
            View My Work <ArrowDown className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>

      <div
        className="absolute inset-0 z-0"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: '1000px' }}
      >
        <div
          className="w-full h-full transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(1.1)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className="absolute w-1/4 h-full"
              style={{
                transform: `rotateY(${index * 90}deg) translateZ(300px)`,
                backfaceVisibility: 'hidden',
              }}
            >
              <Image
                src={project.images[0]}
                alt={project.title}
                width={600}
                height={800}
                className="w-full h-full object-cover opacity-15"
                data-ai-hint={project.dataAiHint}
              />
               <div className="absolute inset-0 bg-background/50"></div>
            </div>
          ))}
        </div>
      </div>
       <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-1"></div>
    </section>
  );
}
