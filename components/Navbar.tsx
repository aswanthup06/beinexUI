"use client";

import { ChevronDown, Menu, Search } from "lucide-react";

interface NavbarProps {
  onMenuClick?: () => void;
}

const menuItems = ["Overview", "Projects", "My Works", "Reports"];

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-(--navbar-height) border-b border-(--border) bg-(--surface)">
      <div className="flex h-full items-center gap-4 px-4 lg:px-6">
        {/* Left — Logo + Navigation */}
        <div className="flex min-w-0 items-center gap-6">
          {/* Mobile Menu */}
          <button
            onClick={onMenuClick}
            className="rounded-(--radius-md) p-2 text-(--text-secondary) hover:bg-(--surface-soft) lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={19} />
          </button>

          {/* Logo */}
         <div className="flex shrink-0 items-center">
  <img
    src="/beinex-logo.svg"
    alt="Beinex"
    className="h-6 w-auto"
  />
</div>

          {/* Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {menuItems.map((item, index) => (
              <a
                key={item}
                href="#"
                className={`rounded-(--radius-md) px-3 py-2 text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-(--surface-soft) text-(--text-primary)"
                    : "text-(--text-secondary) hover:bg-(--surface-soft) hover:text-(--text-primary)"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Section */}
        <div className="ml-auto flex items-center gap-3">
          {/* Search */}
          <div className="hidden w-64 lg:block xl:w-80">
            <label className="flex h-9 items-center gap-2 rounded-(--radius-md) border border-(--border) bg-(--surface-soft) px-3 transition-colors focus-within:border-(--primary-700) focus-within:bg-(--surface)">
              <Search
                size={16}
                className="shrink-0 text-(--text-disabled)"
              />

              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-disabled)"
              />

              <kbd className="hidden shrink-0 rounded border border-(--border-strong) bg-(--surface) px-1.5 py-0.5 text-[10px] font-medium text-(--text-muted) xl:block">
                ⌘K
              </kbd>
            </label>
          </div>

          {/* Mobile Search */}
          <button
            className="rounded-(--radius-md) p-2 text-(--text-secondary) hover:bg-(--surface-soft) lg:hidden"
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* Profile */}
          <button
            className="flex shrink-0 items-center gap-2 rounded-(--radius-md) py-1 pl-2 pr-1 hover:bg-(--surface-soft)"
            aria-label="Account menu"
          >
       <img
  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=faces&w=100&h=100&q=80"
  alt="Profile"
  className="h-8 w-8 rounded-full object-cover"
/>

            <ChevronDown
              size={14}
              className="hidden text-(--text-muted) sm:block"
            />
          </button>
        </div>
      </div>
    </header>
  );
}