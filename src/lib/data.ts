import type { LucideIcon } from 'lucide-react';
import { Code, Bot, BarChart, BrainCircuit } from 'lucide-react';

export const projects = [
  {
    slug: 'ai-powered-hr-analytics',
    title: 'AI-Powered HR Analytics',
    description:
      'A comprehensive platform that leverages AI to analyze HR data, providing insights into employee performance, retention, and recruitment. Features predictive modeling for talent acquisition.',
    images: [
      'https://placehold.co/1200x800/1A237E/FFFFFF.png',
      'https://placehold.co/1200x800/BB86FC/121212.png',
      'https://placehold.co/1200x800/121212/FFFFFF.png',
    ],
    skills: ['Next.js', 'Python', 'TensorFlow', 'GenAI', 'Tailwind CSS'],
    dataAiHint: 'data analytics',
  },
  {
    slug: 'interactive-data-visualizer',
    title: 'Interactive Data Visualizer',
    description:
      'A web-based tool for creating dynamic and interactive data visualizations. Users can upload datasets and generate various chart types, from bar graphs to complex heatmaps, with real-time updates.',
    images: [
      'https://placehold.co/1200x800/1A237E/FFFFFF.png',
      'https://placehold.co/1200x800/BB86FC/121212.png',
      'https://placehold.co/1200x800/121212/FFFFFF.png',
    ],
    skills: ['React', 'D3.js', 'Node.js', 'Firebase'],
    dataAiHint: 'charts graphs',
  },
  {
    slug: 'e-commerce-platform',
    title: 'Next-Gen E-Commerce Platform',
    description:
      'A scalable and modern e-commerce solution with a focus on user experience. Features include a personalized recommendation engine, streamlined checkout process, and a robust inventory management system.',
    images: [
      'https://placehold.co/1200x800/1A237E/FFFFFF.png',
      'https://placehold.co/1200x800/BB86FC/121212.png',
      'https://placehold.co/1200x800/121212/FFFFFF.png',
    ],
    skills: ['Next.js', 'Stripe', 'PostgreSQL', 'GraphQL'],
    dataAiHint: 'online shopping',
  },
  {
    slug: 'real-time-collaboration-tool',
    title: 'Real-Time Collaboration Tool',
    description:
      'A whiteboard application that allows teams to collaborate in real-time. Supports shared cursors, text editing, drawing tools, and video conferencing, built on a low-latency architecture.',
    images: [
      'https://placehold.co/1200x800/1A237E/FFFFFF.png',
      'https://placehold.co/1200x800/BB86FC/121212.png',
      'https://placehold.co/1200x800/121212/FFFFFF.png',
    ],
    skills: ['TypeScript', 'WebSockets', 'React', 'Redis'],
    dataAiHint: 'team meeting',
  },
];

export interface Skill {
  name: string;
  level: number;
  Icon: LucideIcon;
}

export const skills: Skill[] = [
  { name: 'React / Next.js', level: 95, Icon: Code },
  { name: 'GenAI Integration', level: 90, Icon: Bot },
  { name: 'Data Visualization', level: 85, Icon: BarChart },
  { name: 'Machine Learning', level: 80, Icon: BrainCircuit },
  { name: 'TypeScript', level: 95, Icon: Code },
  { name: 'Node.js', level: 90, Icon: Code },
];
