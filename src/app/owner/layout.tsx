import DashboardShell from "@/components/DashboardShell";

const ownerLinks = [
  { label: "Overview", href: "/owner" },
  { label: "Orders", href: "/owner/orders" },
  { label: "Products", href: "/owner/products" },
];

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell title="Owner Dashboard" links={ownerLinks}>
      {children}
    </DashboardShell>
  );
}
