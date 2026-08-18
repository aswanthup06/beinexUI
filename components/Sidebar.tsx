"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

interface MenuItem {
  label: string;
  href: string;
}

const workspaceItems: MenuItem[] = [
  { label: "Dashboard", href: "/" },
  { label: "My tasks", href: "/tasks" },
  { label: "Inbox (3)", href: "/inbox" },
];

const projectItems: MenuItem[] = [
  { label: "Website project", href: "/projects/website" },
  { label: "Mobile app", href: "/projects/mobile" },
  { label: "Campaign", href: "/projects/campaign" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavItem({
  item,
  active,
  onClick,
}: {
  item: MenuItem;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`
        relative block rounded-(--radius-sm) px-3 py-1.5 text-sm
        transition-colors duration-150
        ${
          active
            ? "font-semibold text-(--primary-900)"
            : "text-(--text-secondary) hover:text-(--text-primary)"
        }
      `}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-(--secondary-900)" />
      )}
      <span className="pl-2">{item.label}</span>
    </Link>
  );
}

export default function Sidebar({ open = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden
        className={`
          fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 lg:hidden
          ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}
        `}
      />

      <aside
        aria-label="Main navigation"
        className={`
          fixed left-0 top-(--navbar-height) z-50
          h-[calc(100vh-var(--navbar-height))] w-(--sidebar-width)
          border-r border-(--border) bg-(--surface)
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        `}
      >
        <nav className="flex h-full flex-col gap-6 px-3 py-6">
          <section className="space-y-0.5">
            <h2 className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide text-(--text-disabled)">
              Workspace
            </h2>
            {workspaceItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                active={isActive(pathname, item.href)}
                onClick={onClose}
              />
            ))}
          </section>

          <section className="space-y-0.5">
            <h2 className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide text-(--text-disabled)">
              Projects
            </h2>
            {projectItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                active={isActive(pathname, item.href)}
                onClick={onClose}
              />
            ))}
            <Link
              href="/projects/new"
              onClick={onClose}
              className="block rounded-(--radius-sm) px-5 py-1.5 text-sm text-(--text-muted) transition-colors duration-150 hover:text-(--text-primary)"
            >
              + Add project
            </Link>
          </section>
        </nav>
      </aside>
    </>
  );
}