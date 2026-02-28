
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Calendar, CheckCircle2, Search, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center md:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4 text-accent" />
              Revolutionizing Workspace Management
            </div>
            <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-primary md:text-7xl">
              Reserve Your Success with <span className="text-accent">ReserveHub</span>
            </h1>
            <p className="mb-10 text-lg text-muted-foreground md:text-xl">
              Seamlessly book meeting rooms, professional equipment, and specialized services. 
              Enhanced with AI to help you find the perfect slot, every time.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-8 text-lg font-bold shadow-xl transition-transform hover:scale-105">
                <Link href="/explore">Start Browsing</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full px-8 text-lg font-bold transition-transform hover:scale-105">
                <Link href="/assistant">Talk to Assistant</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Preview */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Why Choose ReserveHub?</h2>
              <p className="text-muted-foreground">The only tool you need for all your booking requirements.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: 'Real-time Availability',
                  desc: 'Instantly view open slots with our dynamic calendar integration.',
                  icon: Calendar
                },
                {
                  title: 'Smart AI Assistant',
                  desc: 'Our GenAI helps you navigate complex rules and suggests optimal times.',
                  icon: Sparkles
                },
                {
                  title: 'Easy Management',
                  desc: 'One dashboard to rule them all. Manage, modify or cancel with ease.',
                  icon: Search
                }
              ].map((f, i) => (
                <div key={i} className="flex flex-col items-center rounded-2xl border p-8 text-center transition-all hover:border-primary/50 hover:shadow-lg">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 text-primary">
                    <f.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-primary">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-20 text-center">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-2xl font-bold text-muted-foreground">TRUSTED BY INNOVATIVE TEAMS WORLDWIDE</h2>
            <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale">
              <span className="text-2xl font-black">TECHCORP</span>
              <span className="text-2xl font-black">GLOBALINIT</span>
              <span className="text-2xl font-black">NEXUSLABS</span>
              <span className="text-2xl font-black">STRATAGEM</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-12 text-center">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-center gap-2">
            <Calendar className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight text-primary">ReserveHub</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 ReserveHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
