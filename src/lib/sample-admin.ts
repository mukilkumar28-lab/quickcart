export type StoreStatus = "Pending" | "Approved" | "Suspended" | "Rejected";

export type StoreApplication = {
  id: string;
  name: string;
  ownerName: string;
  area: string;
  appliedOn: string;
  status: StoreStatus;
};

// Fake data for building the UI. Replaced by real database data in Phase 4.
export const sampleApplications: StoreApplication[] = [
  { id: "s1", name: "Fresh Basket Mart", ownerName: "Suresh Kumar", area: "Main Road", appliedOn: "02 Dec 2026", status: "Approved" },
  { id: "s2", name: "Green Valley Supermarket", ownerName: "Anitha R", area: "Market Street", appliedOn: "05 Dec 2026", status: "Approved" },
  { id: "s3", name: "Daily Needs Store", ownerName: "Mohan S", area: "Station Road", appliedOn: "09 Dec 2026", status: "Suspended" },
  { id: "s4", name: "Family Mart", ownerName: "Priya V", area: "Lake View Road", appliedOn: "12 Dec 2026", status: "Approved" },
  { id: "s5", name: "City Fresh Grocers", ownerName: "Vijay M", area: "Bazaar Street", appliedOn: "18 Dec 2026", status: "Pending" },
  { id: "s6", name: "Smart Choice Mart", ownerName: "Revathi K", area: "Gandhi Nagar", appliedOn: "20 Dec 2026", status: "Pending" },
];

// Sample platform numbers (fake). Real values will come from the database.
export const samplePlatform = {
  totalCustomers: 1240,
  weeklyOrderValue: 184500,
  commissionRate: 0.05,
};

export const storeStatusColor: Record<
  StoreStatus,
  "green" | "red" | "gray" | "yellow"
> = {
  Pending: "yellow",
  Approved: "green",
  Suspended: "red",
  Rejected: "gray",
};