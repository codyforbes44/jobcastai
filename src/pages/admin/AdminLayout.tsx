import { Outlet } from "react-router-dom";
import {
  SidebarProvider,
  SidebarTrigger,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";
import MobileBottomNav from "@/components/admin/MobileBottomNav";
import { LayoutDashboard, Phone, Mail, Users, LogOut, Briefcase, Building2, FileText } from "lucide-react";
import logo from "@/assets/JobCastAI_Logo.png";

const navItems = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Voice Calls", url: "/admin/calls", icon: Phone },
  { title: "Contacts", url: "/admin/contacts", icon: Mail },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Jobs", url: "/admin/jobs", icon: Briefcase },
  { title: "Clients", url: "/admin/clients", icon: Building2 },
  { title: "Applications", url: "/admin/applications", icon: FileText },
];

function AdminSidebar() {
  const { signOut, user } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="p-4">
        {!collapsed && <img src={logo} alt="JobCast AI" className="h-10" />}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Admin</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/admin"}
                      className="flex items-center gap-2 hover:bg-sidebar-accent/50 rounded-md px-2 py-1.5 text-sm"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3 space-y-2">
        {!collapsed && (
          <p className="text-xs text-muted-foreground truncate px-1">
            {user?.email}
          </p>
        )}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-1.5 rounded-md hover:bg-sidebar-accent/50"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && "Logout"}
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

const AdminLayout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center border-b border-border px-4 shrink-0">
            <SidebarTrigger />
            <h1 className="ml-3 text-lg font-display font-semibold">Admin Dashboard</h1>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto pb-20 md:pb-6">
            <Outlet />
          </main>
        </div>
        <MobileBottomNav />
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
