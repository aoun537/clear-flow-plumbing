export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  service: string;
  date: string;
  source: "Google" | "Trustpilot" | "Checkatrade";
}

export interface Project {
  id: string;
  title: string;
  location: string;
  serviceType: string;
  category: "residential" | "commercial" | "emergency";
  /** The finished result — always required. */
  image: string;
  /** Optional "before" shot. When present the card renders a before/after slider. */
  beforeImage?: string;
  completed: boolean;
  completionDate: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email?: string;
  serviceType: string;
  postcode: string;
  message?: string;
  preferredDate?: string;
}
