export type StoreStatus = "pending" | "approved" | "suspended" | "rejected";

export const storeStatusColor: Record<
  StoreStatus,
  "green" | "red" | "gray" | "yellow"
> = {
  pending: "yellow",
  approved: "green",
  suspended: "red",
  rejected: "gray",
};

export const storeStatusLabel: Record<StoreStatus, string> = {
  pending: "Pending approval",
  approved: "Approved",
  suspended: "Suspended",
  rejected: "Rejected",
};

export const storeStatusMessage: Record<StoreStatus, string> = {
  pending: "Your application is waiting for an admin to review it.",
  approved: "Your store is live. Customers can see it.",
  suspended: "Your store is suspended. Customers cannot see it. Contact the admin.",
  rejected: "Your application was rejected.",
};
