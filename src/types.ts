export interface Event {
  service: string;
  timestamp: string;
}

export interface RawEvent {
  service?: string;
  timestamp?: string;
}

export interface ServiceWiseEvents {
  [service: string]: string[];
}

export interface Alert {
  service: string;
  alert_at: string;
}
