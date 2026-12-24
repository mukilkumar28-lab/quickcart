import { Suspense } from "react";
import DashboardShell from "@/components/DashboardShell";
import RoleGate from "@/components/RoleGate";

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
      <Suspense fallback={<p className="text-gray-500">Checking access...</p>}>
        <RoleGate allowed={["admin"]}>{children}</RoleGate>
      </Suspense>
    </DashboardShell>
  );
}
