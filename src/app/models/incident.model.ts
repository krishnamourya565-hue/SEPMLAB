export interface Incident {
  id: number;
  type: 'Fire' | 'Flood' | 'Accident' | 'Medical';
  location: { lat: number; lng: number };
  status: 'Reported' | 'Dispatching' | 'On-Site' | 'Resolved';
  reportedAt: Date;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
}