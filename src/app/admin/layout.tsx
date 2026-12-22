import DashboardShell from "@/components/DashboardShell";

const adminLinks = [
  { label: "Overview", href: "/admin" },
  { label: "Stores", href: "/admin/stores" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell title="Admin Dashboard" links={adminLinks}>
      {children}
    </DashboardShell>
  );
}