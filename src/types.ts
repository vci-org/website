
export interface NavItem {
  label: string;
  path: string;
}

export interface Association {
  id: string;
  name: string;
  category: string;
  locationLabel: string;
  website: string;
  socials: string;
  edition: number | string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  imageUrl?: string;
  gallery?: {
    src: string;
    alt: string;
  }[];
  partners?: string[];
  status: 'past' | 'future';
  route?: string; // Named walking route the project follows, shown as a highlight
  googleFormUrl?: string; // If provided, "Partecipa" button is active
  content?: {
    type: 'text' | 'image';
    value: string;
  }[];
}

export interface ArchiveEdition {
  id: string;
  year: number;
  duration: string; // e.g. "3 weeks", "1 week"
  title: string;
  description: string;
  days: {
    dayNumber: number;
    date: string;
    weekLabel?: string;
    startPoint: string;
    endPoint: string;
    associationsMet: string[];
    gpxUrl?: string; // For komoot or gpx iframe/link
  }[];
}
