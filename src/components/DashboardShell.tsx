"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { label: string; href: string };

type DashboardShellProps = {
  title: string;
  links: NavItem[];
  children: React.ReactNode;
};

export default function DashboardShell({
  title,
  links,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="md:w-56 md:shrink-0">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
          {title}
        </p>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {links.map((link) => {
            const isFirst = link.href === links[0].href;
            const active = isFirst
              ? pathname === link.href
              : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium ${
                  active
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
