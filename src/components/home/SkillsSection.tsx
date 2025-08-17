'use client';

import { useEffect, useState } from 'react';
import { skills, type Skill } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';

function SkillBar({ skill }: { skill: Skill }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(skill.level), 100);
    return () => clearTimeout(timer);
  }, [skill.level]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <skill.Icon className="h-5 w-5 text-accent" />
          <span className="font-medium">{skill.name}</span>
        </div>
        <span className="text-sm text-muted-foreground">{skill.level}%</span>
      </div>
      <Progress value={progress} className="h-2 [&>div]:bg-accent" />
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Technical Skills</h2>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto text-balance">
          My expertise spans across the full stack, with a strong focus on modern JavaScript frameworks and AI technologies.
        </p>
      </div>
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {skills.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
