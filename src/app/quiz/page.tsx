import QuizForm from '@/components/quiz/quiz-form';
import { Droplets } from 'lucide-react';

export default function QuizPage() {
  return (
    <div className="bg-card">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
            <Droplets className="w-16 h-16 mx-auto text-primary opacity-50 mb-4" />
          <h1 className="text-4xl md:text-5xl font-headline font-bold">
            The Water Finder
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Answer a few simple questions, and our AI-powered water sommelier will find the perfect match for your unique needs and preferences.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mt-12">
          <QuizForm />
        </div>
      </div>
    </div>
  );
}
