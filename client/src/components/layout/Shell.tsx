
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Toaster } from "@/components/ui/toaster";
import { Bell, Search, Plus, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user } = useAuth();
  const isClubContext = location.startsWith("/club/");
  
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <AppSidebar />
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Enhanced Command Zone Header */}
          <header className="h-16 border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-50 px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="-ml-2" />
              <div className="h-6 w-[1px] bg-border mx-2 hidden md:block" />
              
              {/* Context Indicator */}
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="rounded-full bg-secondary/50 font-bold text-[10px] uppercase tracking-wider px-2 border-primary/20 text-primary">
                  {user?.role}
                </Badge>
                {isClubContext && (
                  <Badge className="rounded-full bg-primary text-white font-bold text-[10px] uppercase tracking-wider px-2 border-none">
                    Active Club
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex-1 max-w-md hidden md:flex relative group">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Search campus ecosystem..." 
                className="pl-10 rounded-full bg-secondary/30 border-transparent focus:border-primary/30 focus:bg-background transition-all shadow-none h-9"
              />
            </div>
            
            <div className="flex items-center gap-3">
              {/* Contextual Primary Action */}
              {user?.role === "LEAD" ? (
                <Button size="sm" className="rounded-full px-4 h-9 shadow-lg shadow-primary/20 hidden sm:flex">
                  <Plus className="mr-2 h-4 w-4" /> Create Event
                </Button>
              ) : (
                <Button size="sm" className="rounded-full px-4 h-9 shadow-lg shadow-primary/20 hidden sm:flex">
                  <Sparkles className="mr-2 h-4 w-4" /> Discover
                </Button>
              )}

              <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground rounded-full">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
              </Button>
            </div>
          </header>

          {/* Main Content Area */}
          <div className="flex-1 overflow-auto p-6 md:p-8 scroll-smooth">
             <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                {children}
             </div>
          </div>
        </main>
        <Toaster />
      </div>
    </SidebarProvider>
  );
}
