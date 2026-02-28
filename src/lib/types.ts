
export type ResourceType = 'room' | 'equipment' | 'service';

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  description: string;
  image: string;
  capacity?: number;
  rules?: string;
}

export interface Reservation {
  id: string;
  resourceId: string;
  resourceName: string;
  userId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  status: 'confirmed' | 'cancelled' | 'pending';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface AvailabilitySlot {
  resourceId: string;
  date: string;
  slots: string[]; // e.g. ["09:00-10:00", "14:00-15:00"]
}
