
import { Resource, Reservation, AvailabilitySlot } from './types';

export interface IDataService {
  getResources(): Promise<Resource[]>;
  getResourceById(id: string): Promise<Resource | undefined>;
  getReservationsByUserId(userId: string): Promise<Reservation[]>;
  createReservation(reservation: Omit<Reservation, 'id' | 'status'>): Promise<Reservation>;
  cancelReservation(id: string): Promise<boolean>;
  getAvailability(resourceId: string, date: string): Promise<string[]>;
}
