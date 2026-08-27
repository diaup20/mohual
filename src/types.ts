export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  imageUrl: string;
  features: string[];
  equipmentUsed: string[];
  capacity: string;
}

export interface FleetItem {
  id: string;
  name: string;
  category: string;
  capacity: string;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  clientType: string;
  imageUrl: string;
  completionDate: string;
  description: string;
}

export interface QuoteRequest {
  serviceType: string;
  cargoDescription: string;
  estimatedWeight: string;
  fromCity: string;
  toCity: string;
  needsCrane: boolean;
  clientName: string;
  clientPhone: string;
  notes: string;
}
