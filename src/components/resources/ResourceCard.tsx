
import Image from 'next/image';
import { Users, Info, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Resource } from '@/lib/types';
import Link from 'next/link';

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-xl">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={resource.image}
          alt={resource.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint={resource.type}
        />
        <div className="absolute left-3 top-3">
          <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-sm">
            {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{resource.name}</CardTitle>
          {resource.capacity && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{resource.capacity}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {resource.description}
        </p>
      </CardContent>
      <CardFooter className="border-t bg-secondary/30 pt-4">
        <Button asChild className="w-full gap-2 font-semibold shadow-md group-hover:bg-primary/90">
          <Link href={`/book/${resource.id}`}>
            Reserve Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
