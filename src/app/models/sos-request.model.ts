export interface SosRequest {
  citizenName: string;
  contactNumber: string;
  emergencyType: 'Medical' | 'Fire' | 'Flood' | 'Accident';
  description: string;
  language: string;
  location?: { lat: number; lng: number }; // We'll grab this from the browser GPS
}