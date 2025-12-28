
import Shell from "@/components/layout/Shell";
import { clubs, stats, upcomingEvents, recentAnnouncements } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  ArrowRight, Calendar, MapPin, Users, Clock, 
  Sparkles, Zap, Trophy, Globe
} from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

export default function Dashboard() {
  const { user } = useAuth();
  
  return (
    <Shell>
      <div className="space-y-12 pb-10">
        
        {/* Personalized Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-1">
               <span className="text-xs font-black uppercase tracking-[0.2em] text-primary bg-primary/10 px-2 py-0.5 rounded">Campus OS</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight leading-tight">
              Hey, {user?.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg">
              {user?.role === "LEAD" 
                ? "Your club metrics are looking great this week. Ready to lead?" 
                : "Campus is buzzing today. You've got 2 events starting soon."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-full px-6 h-12 border-2 hover:bg-secondary font-bold">Timeline</Button>
            <Button className="rounded-full px-8 h-12 shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all font-bold">
              Explore Clubs
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Feed: Today's Timeline */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl font-heading font-black flex items-center gap-2 uppercase tracking-tight">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  Today's Timeline
                </h2>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">March 15, 2025</p>
              </div>
            </div>

            <div className="relative space-y-6 before:absolute before:left-0 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent pl-8">
              {upcomingEvents.slice(0, 2).map((event, idx) => (
                <div key={event.id} className="relative group">
                  <div className={cn(
                    "absolute -left-10 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-4 border-background z-10 transition-transform duration-300 group-hover:scale-125 shadow-lg shadow-primary/20",
                    idx === 0 ? "bg-primary" : "bg-muted-foreground"
                  )} />
                  
                  <Card className="card-hover border-border/50 bg-card/50 backdrop-blur overflow-hidden">
                    <div className="flex flex-col sm:flex-row h-full">
                      <div className="sm:w-48 h-32 sm:h-auto relative shrink-0">
                         <img src={event.image} alt={event.title} className="object-cover w-full h-full" />
                         <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                      </div>
                      <div className="flex-1 p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center gap-2">
                               <Avatar className="h-5 w-5 border border-white/20">
                                 <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${event.club}`} />
                                 <AvatarFallback>{event.club[0]}</AvatarFallback>
                               </Avatar>
                               <span className="text-[10px] font-black text-primary uppercase tracking-widest">{event.club}</span>
                            </div>
                            {idx === 0 && <Badge className="bg-emerald-500 text-white border-none animate-pulse text-[10px]">Ongoing</Badge>}
                          </div>
                          <h3 className="text-xl font-heading font-black mb-2 leading-tight">{event.title}</h3>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-5 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5 font-bold text-foreground">
                            <Clock className="h-3.5 w-3.5 text-primary" /> {event.time}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> {event.location}
                          </span>
                          <Button variant="link" className="ml-auto text-primary p-0 h-auto font-black text-xs group-hover:underline">
                            Quick RSVP
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>

            {/* Recommendations Grid */}
            <div className="pt-8 space-y-6">
               <h2 className="text-2xl font-heading font-black uppercase tracking-tight">Recommended Communities</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {clubs.slice(0, 2).map(club => (
                    <Link key={club.id} href={`/club/${club.id}`}>
                      <Card className="card-hover group border-border/50 bg-card overflow-hidden cursor-pointer h-40">
                         <div className="p-0 h-full relative">
                            <img src={club.banner} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                            <div className="relative p-6 h-full flex flex-col">
                               <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center mb-3 text-white", 
                                  club.id === 'tech-club' ? 'bg-blue-500 shadow-lg shadow-blue-500/20' : 'bg-pink-500 shadow-lg shadow-pink-500/20')}>
                                  <club.icon className="h-5 w-5" />
                               </div>
                               <h4 className="font-black text-lg group-hover:text-primary transition-colors">{club.name}</h4>
                               <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{club.description}</p>
                            </div>
                         </div>
                      </Card>
                    </Link>
                  ))}
               </div>
            </div>
          </div>

          {/* Right Panel: Pulse & Live Updates */}
          <div className="lg:col-span-4 space-y-10">
            <div className="space-y-6">
              <h2 className="text-2xl font-heading font-black flex items-center gap-2 uppercase tracking-tight">
                <Zap className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                Live Pulse
              </h2>
              
              <Card className="border-border/50 shadow-2xl shadow-primary/5 overflow-hidden rounded-2xl">
                <CardHeader className="bg-secondary/20 pb-4 border-b border-border/50">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Recent Activity</CardTitle>
                    <div className="flex gap-1">
                       <div className="h-1 w-1 rounded-full bg-primary" />
                       <div className="h-1 w-1 rounded-full bg-primary/40" />
                       <div className="h-1 w-1 rounded-full bg-primary/20" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border/50">
                    {recentAnnouncements.map((ann, idx) => (
                      <div key={ann.id} className={cn(
                        "p-5 hover:bg-secondary/30 transition-all cursor-pointer group border-l-4 border-transparent",
                        idx === 0 ? "bg-primary/5 border-l-primary" : "hover:border-l-primary/30"
                      )}>
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                             <div className={cn("h-1.5 w-1.5 rounded-full", idx === 0 ? "bg-primary animate-pulse" : "bg-muted-foreground/40")} />
                             <span className="text-[10px] font-black text-primary uppercase tracking-widest">{ann.club}</span>
                          </div>
                          <span className="text-[10px] font-bold text-muted-foreground">{ann.time}</span>
                        </div>
                        <h4 className="text-sm font-black mb-1.5 leading-tight group-hover:text-primary transition-colors">{ann.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{ann.content}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full rounded-none text-[10px] font-black h-12 border-t border-border/50 uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                    View All Activity
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Insight Snippets */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground px-1">Campus Insights</h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.slice(0, 2).map((stat, i) => (
                  <Card key={i} className="border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-all border-dashed">
                    <CardContent className="p-4 space-y-2 text-center">
                      <div className="h-8 w-8 rounded-lg bg-background flex items-center justify-center mx-auto text-primary">
                        <stat.icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-xl font-black font-heading">{stat.value}</h3>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </Shell>
  );
}
