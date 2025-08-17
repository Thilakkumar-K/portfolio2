import InterviewPrepClient from '@/components/interview/InterviewPrepClient';
import PageTransition from '@/components/layout/PageTransition';
import { Bot } from 'lucide-react';

export default function InterviewPrepPage() {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
              <Bot className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline">AI Interview Prep</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto text-balance">
              Paste in your resume, add a job title and company, and let our AI generate personalized interview questions to help you prepare.
            </p>
          </div>
          <InterviewPrepClient />
        </div>
      </div>
    </PageTransition>
  );
}
