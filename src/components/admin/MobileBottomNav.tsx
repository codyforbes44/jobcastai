import { NavLink, useLocation } from "react-router-dom";
import { BarChart3, Phone, Briefcase, FileText } from "lucide-react";

const items = [
  { to: "/admin", icon: BarChart3, label: "Overview" },
  { to: "/admin/calls", icon: Phone, label: "Calls" },
  { to: "/admin/jobs", icon: Briefcase, label: "Jobs" },
  { to: "/admin/applications", icon: FileText, label: "Apps" },
];

const MobileBottomNav = () => {
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-xl border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around h-14">
        {items.map(({ to, icon: Icon, label }) => {
          const isActive = to === "/admin" ? pathname === "/admin" : pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 min-w-[60px] transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
