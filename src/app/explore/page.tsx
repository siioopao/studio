
import { dataService } from '@/lib/mock-data-service';
import { ResourceCard } from '@/components/resources/ResourceCard';
import { Navbar } from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default async function ExplorePage() {
  const resources = await dataService.getResources();

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-primary md:text-4xl">Available Resources</h1>
            <p className="text-muted-foreground">Find and book the perfect space or equipment for your team.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search resources..." className="pl-10" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </main>
    </div>
  );
}
