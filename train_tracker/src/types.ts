export interface Station {
  code: string;
  name: string;
  arrivalTime: string; // HH:mm
  departureTime: string; // HH:mm
  halt: string; // e.g., "5m"
  day: number;
  distance: string; // e.g., "150 km"
  platform?: string;
}

export interface TrainStatus {
  trainNumber: string;
  trainName: string;
  startDate: string;
  currentStation: Station;
  nextStation: Station;
  status: 'ONT' | 'DLY' | 'CNC'; // On Time, Delayed, Cancelled
  delayMinutes: number;
  lastUpdated: string;
  route: Station[];
  currentLocationIndex: number; // Index in route array
}

export interface ApiError {
  message: string;
  code?: string;
}

export interface TrainSummary {
  trainNumber: string;
  trainName: string;
  source: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  days: string[];
}
