
'use client';

import { use, useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { dataService } from '@/lib/mock-data-service';
import { Resource } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Clock, Info, CheckCircle2, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function BookResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [resource, setResource] = useState<Resource | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      const res = await dataService.getResourceById(id);
      if (res) {
        setResource(res);
        if (date) {
          const slots = await dataService.getAvailability(id, format(date, 'yyyy-MM-dd'));
          setAvailableSlots(slots);
        }
      }
    };
    loadData();
  }, [id, date]);

  const handleBook = async () => {
    if (!selectedSlot || !date || !resource) return;
    
    setIsBooking(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1000));
    
    const startTime = selectedSlot;
    const hour = parseInt(startTime.split(':')[0]);
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;

    await dataService.createReservation({
      resourceId: resource.id,
      resourceName: resource.name,
      userId: 'user-1',
      date: format(date, 'yyyy-MM-dd'),
      startTime,
      endTime,
    });

    toast({
      title: 'Success!',
      description: `You have successfully booked ${resource.name} for ${format(date, 'PPP')} at ${startTime}.`,
    });
    
    setIsBooking(false);
    router.push('/dashboard');
  };

  if (!resource) return null;

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <Link href="/explore" className="mb-6 flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Resource Details */}
          <div className="lg:col-span-1">
            <Card className="overflow-hidden border-none shadow-xl">
              <div className="relative h-64 w-full">
                <img src={resource.image} alt={resource.name} className="h-full w-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">{resource.name}</CardTitle>
                <CardDescription>{resource.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 rounded-lg bg-secondary/30 p-4">
                  <Info className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-bold text-primary">Booking Rules</h4>
                    <p className="text-sm text-muted-foreground">{resource.rules}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Flow */}
          <div className="lg:col-span-2">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Select Date
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border shadow"
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                  />
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Select Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {availableSlots.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2">
                      {availableSlots.map((slot) => (
                        <Button
                          key={slot}
                          variant={selectedSlot === slot ? 'default' : 'outline'}
                          onClick={() => setSelectedSlot(slot)}
                          className={`justify-start ${selectedSlot === slot ? 'bg-primary' : ''}`}
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-muted-foreground">
                      No slots available for this day.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Button 
                className="h-14 w-full text-lg font-bold shadow-2xl"
                disabled={!selectedSlot || isBooking}
                onClick={handleBook}
              >
                {isBooking ? (
                  'Confirming Booking...'
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-5 w-5" />
                    Confirm Reservation
                  </>
                )}
              </Button>
              <p className="mt-4 text-center text-sm text-muted-foreground">
                By confirming, you agree to follow the resource rules and guidelines.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
