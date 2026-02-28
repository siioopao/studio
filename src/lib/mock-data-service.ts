
import { IDataService } from './data-service-interface';
import { Resource, Reservation } from './types';
import { PlaceHolderImages } from './placeholder-images';

const mockResources: Resource[] = [
  {
    id: 'room-101',
    name: 'Meeting Room 101',
    type: 'room',
    description: 'A cozy space for up to 6 people with 4K screen and video conferencing.',
    image: PlaceHolderImages.find(img => img.id === 'meeting-room-101')?.imageUrl || '',
    capacity: 6,
    rules: 'Maximum 2 hours per booking. Available weekdays only.'
  },
  {
    id: 'room-conf-a',
    name: 'Conference Room A',
    type: 'room',
    description: 'Large board room for high-stakes meetings, seats up to 20.',
    image: PlaceHolderImages.find(img => img.id === 'conference-room-a')?.imageUrl || '',
    capacity: 20,
    rules: 'Requires manager approval for bookings longer than 3 hours. Available Monday, Wednesday, Friday.'
  },
  {
    id: 'equip-projector',
    name: 'Projector',
    type: 'equipment',
    description: 'Portable high-definition projector for presentations.',
    image: PlaceHolderImages.find(img => img.id === 'projector-hq')?.imageUrl || '',
    rules: 'Can be reserved for up to 8 hours. Available daily.'
  }
];

let mockReservations: Reservation[] = [
  {
    id: 'res-1',
    resourceId: 'room-101',
    resourceName: 'Meeting Room 101',
    userId: 'user-1',
    date: '2024-08-01',
    startTime: '09:00',
    endTime: '10:00',
    status: 'confirmed'
  }
];

export class MockDataService implements IDataService {
  async getResources(): Promise<Resource[]> {
    return mockResources;
  }

  async getResourceById(id: string): Promise<Resource | undefined> {
    return mockResources.find(r => r.id === id);
  }

  async getReservationsByUserId(userId: string): Promise<Reservation[]> {
    return mockReservations.filter(r => r.userId === userId);
  }

  async createReservation(res: Omit<Reservation, 'id' | 'status'>): Promise<Reservation> {
    const newReservation: Reservation = {
      ...res,
      id: Math.random().toString(36).substr(2, 9),
      status: 'confirmed'
    };
    mockReservations.push(newReservation);
    return newReservation;
  }

  async cancelReservation(id: string): Promise<boolean> {
    mockReservations = mockReservations.map(r => r.id === id ? { ...r, status: 'cancelled' } : r);
    return true;
  }

  async getAvailability(resourceId: string, date: string): Promise<string[]> {
    // Basic mock availability logic
    const allSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    const taken = mockReservations
      .filter(r => r.resourceId === resourceId && r.date === date && r.status !== 'cancelled')
      .map(r => r.startTime);
    
    return allSlots.filter(s => !taken.includes(s));
  }
}

export const dataService: IDataService = new MockDataService();
