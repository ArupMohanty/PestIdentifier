// src/data/scopeOptions.ts
import { ReactElement } from 'react';
// This import will work after we create Icons.tsx in the next step
import {
  IconKitchen, IconBathroom, IconBed, IconLivingRoom, IconBasement, IconGarden, IconMultiple,
  IconOne, IconFew, IconMany,
  IconApartment, IconHouse, IconLargeHouse
} from '../components/Icons';

// Define clear types for our data structures
export interface LocationOption {
  id: string;
  name: string;
  address: string;
  icon: ReactElement;
}

export interface SelectableOption {
  id: string;
  name: string;
  icon: ReactElement;
}

export interface PropertySizeOption {
  id: string;
  primaryName: string;
  secondaryInfo: string;
  icon: ReactElement;
}

// --- Data Arrays ---
export const locations: LocationOption[] = [
  { id: 'Kitchen', name: 'Kitchen', address: 'Sinks, cabinets, appliances.', icon: <IconKitchen /> },
  { id: 'Bathroom', name: 'Bathroom', address: 'Showers, sinks, toilets.', icon: <IconBathroom /> },
  { id: 'Bedroom(s)', name: 'Bedroom(s)', address: 'Closets, beds, windows.', icon: <IconBed /> },
  { id: 'Living Area', name: 'Living Area', address: 'Lounge or dining room.', icon: <IconLivingRoom /> },
  { id: 'Basement / Attic', name: 'Basement / Attic', address: 'Storage, dark areas.', icon: <IconBasement /> },
  { id: 'Outside / Garden', name: 'Outside / Garden', address: 'Patios, lawns, foundation.', icon: <IconGarden /> },
  { id: 'Multiple / Other', name: 'Multiple / Other', address: 'Pest seen in various places', icon: <IconMultiple /> },
];

export const pestCounts: SelectableOption[] = [
  { id: 'Just one', name: 'Just One', icon: <IconOne /> },
  { id: 'A few (2-10)', name: 'A Few (2-10)', icon: <IconFew /> },
  { id: 'Many (10+)', name: 'Many (10+)', icon: <IconMany /> },
];

export const propertySizes: PropertySizeOption[] = [
  { id: 'Apartment / Small Unit', primaryName: 'Apartment', secondaryInfo: '(1-2 bedrooms)', icon: <IconApartment /> },
  { id: 'Standard House', primaryName: 'Standard House', secondaryInfo: '(3-4 bedrooms)', icon: <IconHouse /> },
  { id: 'Large House', primaryName: 'Large House', secondaryInfo: '(5+ bedrooms)', icon: <IconLargeHouse /> },
];