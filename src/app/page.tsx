import { LoginForm } from '@/components/login-form';
import { BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-primary text-primary-foreground rounded-full p-4 mb-4 shadow-lg">
                <BookOpen className="h-10 w-10" />
            </div>
            <h1 className="text-5xl font-bold font-headline text-primary">EduConnect</h1>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">Connecting educators, parents, and students seamlessly through one unified platform.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
