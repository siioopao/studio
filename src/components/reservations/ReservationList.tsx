
'use client';

import { Reservation } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar as CalendarIcon, Clock, MoreHorizontal, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

interface ReservationListProps {
  reservations: Reservation[];
  onCancel: (id: string) => void;
}

export function ReservationList({ reservations, onCancel }: ReservationListProps) {
  if (reservations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 text-center">
        <CalendarIcon className="mb-4 h-12 w-12 text-muted-foreground/30" />
        <h3 className="text-lg font-semibold">No reservations found</h3>
        <p className="text-sm text-muted-foreground">You haven't made any bookings yet.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {reservations.map((res) => (
        <Card key={res.id} className="overflow-hidden transition-all hover:border-primary/50">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex flex-col gap-1">
              <h4 className="text-lg font-bold text-primary">{res.resourceName}</h4>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <CalendarIcon className="h-4 w-4" />
                  {format(new Date(res.date), 'PPP')}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {res.startTime} - {res.endTime}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge 
                variant={res.status === 'confirmed' ? 'default' : 'secondary'}
                className={res.status === 'cancelled' ? 'bg-destructive/10 text-destructive' : ''}
              >
                {res.status.toUpperCase()}
              </Badge>

              {res.status === 'confirmed' && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem 
                      className="text-destructive focus:text-destructive"
                      onClick={() => onCancel(res.id)}
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Cancel Booking
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
