
import Shell from "@/components/layout/Shell";
import { clubs, stats, upcomingEvents, recentAnnouncements } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Calendar, MapPin, Users, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <Shell>
      <div className="space-y-8">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, Alex. Here's what's happening on campus today.</p>
          </div>
          <Button className="font-medium shadow-lg shadow-primary/20">
            Find a Club
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card hover:border-primary/20 transition-all duration-300">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold font-heading">{stat.value}</h3>
                  <p className="text-xs text-emerald-500 font-medium">{stat.change}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Events & Feed) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-heading font-semibold">Upcoming Events</h2>
              <Link href="/events" className="text-sm text-primary hover:underline">View all</Link>
            </div>

            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row h-full">
                    <div className="sm:w-48 h-32 sm:h-auto relative overflow-hidden">
                       <img 
                          src={event.image} 
                          alt={event.title} 
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                       />
                       <div className="absolute top-2 left-2">
                         <Badge variant="secondary" className="backdrop-blur-md bg-background/80 font-mono text-xs">
                           {event.type}
                         </Badge>
                       </div>
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                           <h3 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors">{event.title}</h3>
                           <Badge variant="outline" className="text-xs">{event.date}</Badge>
                        </div>
                        <p className="text-muted-foreground text-sm mt-1">{event.club}</p>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {event.time}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {event.location}</span>
                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {event.attendees} Registered</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
             <div className="space-y-4">
               <h2 className="text-xl font-heading font-semibold">Quick Actions</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {["Register Club", "Book Venue", "Submit Budget", "Report Issue"].map((action) => (
                   <Button key={action} variant="outline" className="h-24 flex-col gap-2 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all">
                     <span className="text-2xl">+</span>
                     {action}
                   </Button>
                 ))}
               </div>
             </div>
          </div>

          {/* Right Column (Announcements & My Clubs) */}
          <div className="space-y-8">
            
             {/* Announcements */}
            <Card className="border-border/50 bg-secondary/20">
              <CardHeader>
                <CardTitle className="text-lg font-heading">Announcements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {recentAnnouncements.map((announcement) => (
                   <div key={announcement.id} className="relative pl-4 border-l-2 border-primary/20 hover:border-primary transition-colors">
                      <p className="text-xs text-muted-foreground mb-1">{announcement.club} • {announcement.time}</p>
                      <h4 className="font-medium text-sm mb-1">{announcement.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{announcement.content}</p>
                   </div>
                ))}
                <Button variant="ghost" className="w-full text-xs h-8">View All Updates</Button>
              </CardContent>
            </Card>

            {/* Suggested Clubs */}
            <div className="space-y-4">
               <h2 className="text-lg font-heading font-semibold">Recommended for you</h2>
               <div className="space-y-3">
                  {clubs.slice(0, 3).map(club => (
                    <Link key={club.id} href={`/club/${club.id}`}>
                      <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer group">
                        <div className={`h-10 w-10 rounded-lg ${club.bgColor} ${club.color} flex items-center justify-center`}>
                          <club.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm group-hover:text-primary transition-colors">{club.name}</h4>
                          <p className="text-xs text-muted-foreground">{club.category}</p>
                        </div>
                        {club.status === "Recruiting" && (
                          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        )}
                      </div>
                    </Link>
                  ))}
               </div>
            </div>

          </div>
        </div>
      </div>
    </Shell>
  );
}
