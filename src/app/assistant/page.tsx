
import { Navbar } from '@/components/layout/Navbar';
import { AssistantChat } from '@/components/ai/AssistantChat';
import { Info, Sparkles } from 'lucide-react';

export default function AssistantPage() {
  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <Navbar />
      
      <main className="container mx-auto flex flex-col items-center justify-center px-4 py-12 md:py-20">
        <div className="mb-12 text-center max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-bold text-primary">
            <Sparkles className="h-4 w-4" />
            AI POWERED
          </div>
          <h1 className="mb-4 text-4xl font-extrabold text-primary md:text-5xl">Your Intelligent Booking Partner</h1>
          <p className="text-lg text-muted-foreground">
            Our AI understands your needs. Ask about room availability, equipment specs, or finding the perfect time for your next meeting.
          </p>
        </div>

        <div className="w-full max-w-3xl">
          <AssistantChat />
          
          <div className="mt-8 flex items-start gap-3 rounded-xl bg-primary/5 p-4 text-sm text-primary">
            <Info className="h-5 w-5 shrink-0" />
            <p>
              <strong>Pro Tip:</strong> Try asking something like: 
              <span className="italic"> "Is Meeting Room 101 available tomorrow morning?"</span> or 
              <span className="italic"> "What are the rules for Conference Room A?"</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
