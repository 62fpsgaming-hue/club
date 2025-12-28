
import Shell from "@/components/layout/Shell";
import { clubs, stats, upcomingEvents, recentAnnouncements, currentUser } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, Calendar, MapPin, Users, Clock, 
  Sparkles, Bell, CheckCircle2, AlertCircle,
  Zap, Trophy, Globe
} from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <Shell>
      <div className="space-y-10">
        
        {/* Personalized Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-heading font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Welcome back, {currentUser.name.split(' ')[0]} <span className="inline-block animate-bounce">👋</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              You have <span className="text-primary font-semibold">2 events</span> today and <span className="text-primary font-semibold">3 pending tasks</span>.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-full px-6">Manage My Clubs</Button>
            <Button className="rounded-full px-6 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              Join New Club
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Primary Action Zone: "What's Happening Today" */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
                <Clock className="h-6 w-6 text-primary" />
                Your Schedule Today
              </h2>
              <Badge variant="secondary" className="rounded-full px-3 py-1">March 15, 2025</Badge>
            </div>

            <div className="grid gap-4">
              {upcomingEvents.slice(0, 2).map((event) => (
                <Card key={event.id} className="card-hover group border-border/50 bg-card overflow-hidden">
                  <div className="flex flex-col sm:flex-row h-full">
                    <div className="sm:w-56 h-40 sm:h-auto relative">
                       <img src={event.image} alt={event.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                       <div className="absolute top-3 left-3 flex flex-col gap-2">
                         <Badge className="bg-primary/90 backdrop-blur-md text-white border-none shadow-lg">
                           {event.type}
                         </Badge>
                       </div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">{event.club}</p>
                          <h3 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">{event.title}</h3>
                        </div>
                        <div className="bg-secondary/50 rounded-xl p-2 text-center min-w-[60px]">
                           <span className="block text-xs font-bold text-muted-foreground uppercase">{event.date.split(' ')[0]}</span>
                           <span className="block text-lg font-bold">{event.date.split(' ')[1].replace(',', '')}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 mt-auto text-sm text-muted-foreground pt-4 border-t border-border/50">
                        <span className="flex items-center gap-1.5 font-medium"><Clock className="h-4 w-4 text-primary" /> {event.time}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {event.location}</span>
                        <Button variant="ghost" size="sm" className="ml-auto text-primary hover:text-primary hover:bg-primary/10 rounded-full h-8 px-4">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Panel: Personal Assistant */}
          <div className="space-y-8">
            <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
              <Zap className="h-6 w-6 text-yellow-500" />
              Pulse
            </h2>
            
            <Card className="border-border/50 shadow-sm overflow-hidden">
              <CardHeader className="bg-secondary/30 pb-4">
                <CardTitle className="text-base font-heading flex items-center gap-2">
                  <Bell className="h-4 w-4 text-primary" />
                  Live Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border/50">
                  {recentAnnouncements.map((ann) => (
                    <div key={ann.id} className="p-4 hover:bg-secondary/20 transition-colors cursor-pointer group">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{ann.club}</span>
                        <span className="text-[10px] text-muted-foreground">{ann.time}</span>
                      </div>
                      <h4 className="text-sm font-semibold mb-1 group-hover:text-primary transition-colors">{ann.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-1">{ann.content}</p>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full rounded-none text-xs text-primary font-bold h-10 border-t border-border/50">
                  SEE ALL UPDATES
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-lg font-heading font-bold">Recommended for You</h3>
              <div className="space-y-3">
                {clubs.slice(0, 3).map(club => (
                  <Link key={club.id} href={`/club/${club.id}`}>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:bg-secondary/20 transition-all cursor-pointer group">
                      <div className={`h-12 w-12 rounded-xl ${club.bgColor} ${club.color} flex items-center justify-center shrink-0`}>
                        <club.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm truncate group-hover:text-primary transition-colors">{club.name}</h4>
                        <p className="text-xs text-muted-foreground">{club.members} students joined</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Global Insight Section */}
        <div className="pt-4 space-y-6">
          <h2 className="text-2xl font-heading font-bold">Campus Insights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <Card key={i} className="border-border/50 bg-card/40 backdrop-blur-sm group hover:bg-card transition-all">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className="text-emerald-500 bg-emerald-500/5 border-emerald-500/20">
                      {stat.change}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-bold font-heading">{stat.value}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </Shell>
  );
}
