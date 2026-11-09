"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  Search,
  ClipboardList,
  FolderOpen,
  Settings,
  ChevronDown,
  Building2,
  Palette,
  FileSpreadsheet,
  Workflow,
  ShieldCheck,
  Mail,
  Bell,
  Plug,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/org-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/org-dashboard/candidates", label: "Candidates", icon: Users },
  { href: "/org-dashboard/applications", label: "Applications", icon: ClipboardList },
  { href: "/org-dashboard/forms", label: "Forms", icon: FileText },
  { href: "/org-dashboard/documents", label: "Documents", icon: FolderOpen },
];

const SETTINGS_ITEMS = [
  { href: "/org-dashboard/settings/organization", label: "Organization", icon: Building2 },
  { href: "/org-dashboard/settings/branding", label: "Branding", icon: Palette },
  { href: "/org-dashboard/settings/form", label: "Form", icon: FileSpreadsheet },
  { href: "/org-dashboard/settings/workflow", label: "Workflow", icon: Workflow },
  { href: "/org-dashboard/settings/users", label: "Users & Roles", icon: ShieldCheck },
  { href: "/org-dashboard/settings/email", label: "Email", icon: Mail },
  { href: "/org-dashboard/settings/notifications", label: "Notifications", icon: Bell },
  { href: "/org-dashboard/settings/integrations", label: "Integrations", icon: Plug },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const [settingsOpen, setSettingsOpen] = useState(pathname.startsWith("/org-dashboard/settings"));

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="h-16 flex items-center gap-2 px-5 border-b border-slate-200">
          <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-bold">
            CI
          </div>
          <span className="font-semibold text-slate-900">Coach Inventory</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(function (item) {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors " +
                  (isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")
                }
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}

          {/* Settings — collapsible group */}
          <div className="pt-2">
            <button
              onClick={function () { setSettingsOpen(!settingsOpen); }}
              className="flex items-center justify-between w-full gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <span className="flex items-center gap-3">
                <Settings size={18} />
                Settings
              </span>
              <ChevronDown
                size={16}
                className={"transition-transform " + (settingsOpen ? "rotate-180" : "")}
              />
            </button>

            {settingsOpen && (
              <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                {SETTINGS_ITEMS.map(function (item) {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={
                        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors " +
                        (isActive
                          ? "bg-emerald-50 text-emerald-700 font-medium"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-900")
                      }
                    >
                      <Icon size={16} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="p-3 border-t border-slate-200">
          <button
            onClick={function () { console.log("Logout will be added later."); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 w-full transition-colors"
          >
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}