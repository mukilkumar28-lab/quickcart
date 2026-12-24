import { Suspense } from "react";
import DashboardShell from "@/components/DashboardShell";
import RoleGate from "@/components/RoleGate";

const ownerLinks = [
  { label: "Overview", href: "/owner" },
  { label: "My Store", href: "/owner/store" },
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
      <Suspense fallback={<p className="text-gray-500">Checking access...</p>}>
        <RoleGate allowed={["owner"]}>{children}</RoleGate>
      </Suspense>
    </DashboardShell>
  );
}
