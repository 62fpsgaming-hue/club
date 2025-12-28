
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Compass,
  Calendar,
  Users,
  MessageSquare,
  FileText,
  Vote,
  Settings,
  ShieldCheck,
  ChevronRight,
  Circle,
  LogOut
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { clubs } from "@/lib/mock-data";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  // Zone 1: Platform
  const platformItems = [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Explore Clubs", url: "/explore", icon: Compass },
    { title: "Events Hub", url: "/events", icon: Calendar },
  ];

  // Zone 2: Contextual (Current Club if selected)
  const isClubContext = location.startsWith("/club/");
  const clubId = isClubContext ? location.split("/")[2] : null;
  const activeClub = clubs.find(c => c.id === clubId);

  // Filter based on role
  const clubContextItems = [
    { title: "Club Home", url: `/club/${clubId}`, icon: LayoutDashboard },
    ...(user?.role === "LEAD" || user?.role === "MEMBER" ? [
      { title: "Collaboration", url: "/collaboration", icon: MessageSquare },
      { title: "Resources", url: "/resources", icon: FileText },
    ] : []),
    { title: "Elections", url: "/elections", icon: Vote },
  ];

  const systemItems = [
    ...(user?.role === "LEAD" ? [{ title: "Admin Tools", url: "/admin", icon: ShieldCheck }] : []),
    { title: "Settings", url: "/settings", icon: Settings },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="h-20 flex items-center px-4 border-b border-sidebar-border/50">
        <div className="flex items-center gap-3 font-heading font-black text-2xl tracking-tighter text-primary">
          <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20">
            CH
          </div>
          <span className="group-data-[collapsible=icon]:hidden">ClubHub</span>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2 pt-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {platformItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.url}
                    tooltip={item.title}
                    className={cn(
                      "h-11 rounded-xl transition-all duration-200 mb-1",
                      location === item.url ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-bold" : "hover:bg-primary/5 hover:text-primary"
                    )}
                  >
                    <Link href={item.url}>
                      <item.icon className={cn("h-5 w-5", location === item.url ? "text-primary-foreground" : "text-muted-foreground")} />
                      <span className="text-sm">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isClubContext && (
          <SidebarGroup className="animate-in slide-in-from-left-2 duration-300">
            <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-widest text-primary/80 flex items-center gap-2">
              <Circle className="h-2 w-2 fill-primary animate-pulse" />
              {activeClub?.name}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {clubContextItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={location === item.url}
                      className={cn(
                        "h-11 rounded-xl transition-all duration-200 mb-1",
                        location === item.url ? "bg-primary/10 text-primary font-bold border border-primary/20" : "hover:bg-primary/5 hover:text-primary"
                      )}
                    >
                      <Link href={item.url}>
                        <item.icon className="h-5 w-5" />
                        <span className="text-sm">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    className="h-11 rounded-xl hover:bg-primary/5 hover:text-primary transition-all duration-200"
                  >
                    <Link href={item.url}>
                      <item.icon className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border/50 space-y-2">
         <div className="flex items-center gap-3 p-2 rounded-2xl hover:bg-secondary/50 transition-colors cursor-pointer group">
            <Avatar className="h-10 w-10 border-2 border-primary/20 shadow-sm">
              <AvatarImage src={user?.avatar || ""} />
              <AvatarFallback>{user?.name?.[0] || "U"}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden overflow-hidden">
              <span className="text-sm font-black truncate">{user?.name}</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{user?.role}</span>
            </div>
         </div>
         <Button 
            variant="ghost" 
            size="sm" 
            className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:justify-center"
            onClick={logout}
          >
            <LogOut className="h-4 w-4 mr-2 group-data-[collapsible=icon]:mr-0" />
            <span className="group-data-[collapsible=icon]:hidden">Logout</span>
         </Button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
