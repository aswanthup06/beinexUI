"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FolderKanban,
  Settings,
  HelpCircle,
  LogOut,
  X,
  type LucideIcon,
} from "lucide-react";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  onLogout?: () => void;
}

interface MenuItem {
  label: string;
  icon: LucideIcon;
  href: string;
}

const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    label: "Analytics",
    icon: BarChart3,
    href: "/analytics",
  },
  {
    label: "Projects",
    icon: FolderKanban,
    href: "/projects",
  },
  {
    label: "Users",
    icon: Users,
    href: "/users",
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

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
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`
        group relative flex items-center gap-3
        rounded-(--radius-md)
        px-3 py-2.5
        text-sm font-medium
        transition-colors duration-150
        ${
          active
            ? "bg-(--primary-900) !text-white"
            : "text-(--text-secondary) hover:bg-(--surface-soft) hover:text-(--text-primary)"
        }
      `}
    >
      {/* Active indicator */}
      {active && (
        <span
          aria-hidden
          className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-(--primary-900)"
        />
      )}

      <Icon
        size={19}
        strokeWidth={1.8}
        className={
          active
            ? "!text-white"
            : "text-(--text-muted) group-hover:text-(--text-primary)"
        }
      />

      <span className={active ? "!text-white" : ""}>
        {item.label}
      </span>
    </Link>
  );
}

export default function Sidebar({
  open = false,
  onClose,
  onLogout,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          onClick={onClose}
          aria-hidden
          className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 lg:hidden"
        />
      )}

      <aside
        aria-label="Main navigation"
        className={`
          fixed left-0 top-(--navbar-height) z-40
          h-[calc(100vh-var(--navbar-height))]
          w-(--sidebar-width)
          border-r border-(--border)
          bg-(--surface)
          transition-transform duration-200 ease-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex h-full flex-col">
          {/* Mobile close */}
          <div className="flex items-center justify-between border-b border-(--border-soft) p-4 lg:hidden">
            <span className="font-semibold text-(--text-primary)">
              Menu
            </span>

            <button
              onClick={onClose}
              className="rounded-(--radius-md) p-2 text-(--text-secondary) hover:bg-(--surface-soft)"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-3 pl-4">
            {menuItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                active={isActive(pathname, item.href)}
                onClick={onClose}
              />
            ))}
          </nav>

          {/* Bottom */}
          <div className="space-y-1 border-t border-(--border) p-3">
            <NavItem
              item={{
                label: "Settings",
                icon: Settings,
                href: "/settings",
              }}
              active={isActive(pathname, "/settings")}
              onClick={onClose}
            />

            <NavItem
              item={{
                label: "Help & Support",
                icon: HelpCircle,
                href: "/help",
              }}
              active={isActive(pathname, "/help")}
              onClick={onClose}
            />

            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-(--radius-md) px-3 py-2.5 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--danger-soft) hover:text-(--danger)"
            >
              <LogOut size={19} strokeWidth={1.8} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}