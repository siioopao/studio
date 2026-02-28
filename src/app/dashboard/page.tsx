
'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ReservationList } from '@/components/reservations/ReservationList';
import { dataService } from '@/lib/mock-data-service';
import { Reservation } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function DashboardPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    loadReservations();
  }, []);

  async function loadReservations() {
    const data = await dataService.getReservationsByUserId('user-1');
    setReservations(data);
  }

  async function handleCancel(id: string) {
    await dataService.cancelReservation(id);
    toast({
      title: 'Booking Cancelled',
      description: 'Your reservation has been successfully cancelled.',
    });
    loadReservations();
  }

  const upcoming = reservations.filter(r => r.status === 'confirmed');
  const past = reservations.filter(r => r.status === 'cancelled');

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-primary md:text-4xl">My Bookings</h1>
          <p className="text-muted-foreground">Track and manage all your scheduled resources.</p>
        </header>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="bg-white p-1 shadow-sm">
            <TabsTrigger value="upcoming" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Upcoming ({upcoming.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            <ReservationList reservations={upcoming} onCancel={handleCancel} />
          </TabsContent>
          
          <TabsContent value="past">
            <ReservationList reservations={past} onCancel={handleCancel} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
