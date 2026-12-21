export type Store = {
  id: string;
  name: string;
  area: string;
  distanceKm: number;
  opensAt: string;
  closesAt: string;
  isOpen: boolean;
  pickupSlotsLeft: number;
};

// Fake data for building the UI. Replaced by real database data in Phase 4.
export const sampleStores: Store[] = [
  {
    id: "fresh-basket",
    name: "Fresh Basket Mart",
    area: "Main Road",
    distanceKm: 0.8,
    opensAt: "8:00 AM",
    closesAt: "10:00 PM",
    isOpen: true,
    pickupSlotsLeft: 6,
  },
  {
    id: "green-valley",
    name: "Green Valley Supermarket",
    area: "Market Street",
    distanceKm: 1.5,
    opensAt: "7:30 AM",
    closesAt: "9:30 PM",
    isOpen: true,
    pickupSlotsLeft: 2,
  },
  {
    id: "daily-needs",
    name: "Daily Needs Store",
    area: "Station Road",
    distanceKm: 2.3,
    opensAt: "9:00 AM",
    closesAt: "9:00 PM",
    isOpen: false,
    pickupSlotsLeft: 0,
  },
  {
    id: "family-mart",
    name: "Family Mart",
    area: "Lake View Road",
    distanceKm: 3.1,
    opensAt: "8:00 AM",
    closesAt: "10:00 PM",
    isOpen: true,
    pickupSlotsLeft: 9,
  },
];
