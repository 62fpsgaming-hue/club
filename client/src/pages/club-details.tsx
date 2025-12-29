
import Shell from "@/components/layout/Shell";
import { clubs, upcomingEvents } from "@/lib/mock-data";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, Calendar, FileText, MessageSquare, 
  Settings, UserPlus, Link as LinkIcon, Share2,
  CheckCircle2, AlertCircle, MapPin, Clock, ArrowRight
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export default function ClubDetails() {
  const [match, params] = useRoute("/club/:id");
  const clubId = params?.id;
  const club = clubs.find(c => c.id === clubId) || clubs[0];
  const { user } = useAuth();

  const isMemberOrLead = user?.role === "LEAD" || user?.role === "MEMBER";

  return (
    <Shell>
      {/* Hero Header */}
      <div className="relative rounded-3xl overflow-hidden mb-10 border border-border/50 bg-card shadow-2xl shadow-primary/5">
         <div className="h-56 md:h-72 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
            <img src={club.banner} className="w-full h-full object-cover" alt="Banner" />
         </div>
         
         <div className="px-6 md:px-12 pb-8 md:pb-12 relative z-20 flex flex-col md:flex-row items-start md:items-end gap-8 -mt-16 md:-mt-20">
            <div className={cn("h-32 w-32 md:h-40 md:w-40 rounded-[2rem] flex items-center justify-center border-[6px] border-background shadow-2xl transition-transform hover:scale-105", 
               club.bgColor, club.color)}>
               <club.icon className="h-14 md:h-20" />
            </div>
            
            <div className="flex-1 pb-2">
               <div className="flex flex-wrap items-center gap-2 mb-3">
                 <Badge variant="outline" className="bg-background/80 backdrop-blur font-black text-[10px] uppercase tracking-widest border-primary/20 text-primary">{club.category}</Badge>
                 <Badge className={cn("font-black text-[10px] uppercase tracking-widest border-none shadow-lg", 
                    club.status === "Recruiting" ? "bg-emerald-500 text-white" : "bg-secondary text-foreground")}>
                    {club.status}
                 </Badge>
               </div>
               <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight leading-tight">{club.name}</h1>
               <div className="flex items-center gap-6 text-sm font-bold text-muted-foreground mt-3">
                  <span className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> {club.members} Active Members</span>
                  <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> Established 2018</span>
               </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
               <Button variant="outline" size="icon" className="rounded-2xl h-14 w-14 border-2"><Share2 className="h-5 w-5" /></Button>
               {user?.role === "PARTICIPANT" && club.status === "Recruiting" ? (
                  <Button className="flex-1 md:flex-none h-14 px-8 rounded-2xl font-black text-lg shadow-xl shadow-primary/20">Apply to Join</Button>
               ) : (
                  <Button variant="secondary" className="flex-1 md:flex-none h-14 px-8 rounded-2xl font-black text-lg">
                    {isMemberOrLead ? "Workspace" : "Contact Lead"}
                  </Button>
               )}
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
         {/* Main Content */}
         <div className="lg:col-span-8 space-y-12">
            <Tabs defaultValue="overview" className="w-full">
               <TabsList className="w-full justify-start h-auto p-0 bg-transparent border-b-2 border-border/50 rounded-none mb-8 gap-8">
                  <TabsTrigger value="overview" className="rounded-none border-b-4 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-4 font-black text-sm uppercase tracking-widest transition-all">Overview</TabsTrigger>
                  <TabsTrigger value="events" className="rounded-none border-b-4 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-4 font-black text-sm uppercase tracking-widest transition-all">Events</TabsTrigger>
                  <TabsTrigger value="team" className="rounded-none border-b-4 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-4 font-black text-sm uppercase tracking-widest transition-all">Team</TabsTrigger>
               </TabsList>
               
               <TabsContent value="overview" className="space-y-10 animate-in fade-in slide-in-from-bottom-2">
                  <div className="space-y-4">
                     <h2 className="text-3xl font-heading font-black">Our Story</h2>
                     <p className="text-muted-foreground text-lg leading-relaxed">
                        {club.description} We are a community of passionate individuals dedicated to pushing the boundaries of what's possible in the field of {club.category.toLowerCase()}. 
                        Our mission is to foster innovation, collaboration, and learning through hands-on projects, workshops, and competitions.
                     </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <Card className="border-border/50 bg-primary/5 hover:bg-primary/10 transition-colors border-dashed rounded-3xl">
                        <CardContent className="p-8 space-y-4">
                           <div className="h-12 w-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
                              <CheckCircle2 className="h-6 w-6" />
                           </div>
                           <h3 className="text-xl font-heading font-black">Our Mission</h3>
                           <p className="text-muted-foreground leading-relaxed">To empower students with practical skills and provide a platform for showcasing their talent.</p>
                        </CardContent>
                     </Card>
                     <Card className="border-border/50 bg-secondary/20 hover:bg-secondary/30 transition-colors border-dashed rounded-3xl">
                        <CardContent className="p-8 space-y-4">
                           <div className="h-12 w-12 rounded-2xl bg-secondary/40 text-foreground flex items-center justify-center">
                              <AlertCircle className="h-6 w-6" />
                           </div>
                           <h3 className="text-xl font-heading font-black">Membership</h3>
                           <p className="text-muted-foreground leading-relaxed">Open to all students from all years who have a keen interest in {club.tags[0]} and {club.tags[1]}.</p>
                        </CardContent>
                     </Card>
                  </div>
               </TabsContent>
               
               <TabsContent value="events" className="space-y-6">
                  {upcomingEvents.filter(e => e.club === club.name).map(event => (
                    <Card key={event.id} className="border-border/50 group cursor-pointer overflow-hidden rounded-3xl">
                      <div className="flex flex-col sm:flex-row h-full">
                        <div className="sm:w-48 h-40 sm:h-auto overflow-hidden">
                          <img src={event.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="p-6 flex-1 space-y-4">
                          <div className="flex justify-between items-start">
                            <Badge variant="secondary" className="font-black text-[10px] uppercase tracking-widest">{event.type}</Badge>
                            <span className="text-xs font-bold text-muted-foreground">{event.date}</span>
                          </div>
                          <h4 className="text-xl font-black group-hover:text-primary transition-colors">{event.title}</h4>
                          <div className="flex items-center gap-6 text-xs font-bold text-muted-foreground">
                             <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {event.time}</span>
                             <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {event.location}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
               </TabsContent>
            </Tabs>
         </div>

         {/* Sidebar Stats */}
         <div className="lg:col-span-4 space-y-8">
            <Card className="border-border/50 rounded-3xl overflow-hidden shadow-xl shadow-primary/5">
               <CardHeader className="bg-secondary/20 pb-6 border-b border-border/50">
                  <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Club Intelligence</CardTitle>
               </CardHeader>
               <CardContent className="p-8 space-y-6">
                  {[
                    { label: "President", value: "Jordan Lee" },
                    { label: "Meeting Day", value: "Wednesdays, 5 PM" },
                    { label: "Location", value: "Room 304, Tech Block" },
                    { label: "Email", value: `contact@${club.id}.edu`, link: true }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center group">
                       <span className="text-sm font-bold text-muted-foreground">{item.label}</span>
                       <span className={cn("text-sm font-black", item.link ? "text-primary hover:underline cursor-pointer" : "")}>
                        {item.value}
                       </span>
                    </div>
                  ))}
                  
                  <Separator className="bg-border/50" />
                  
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Social Presence</p>
                    <div className="flex gap-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-10 w-10 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-center hover:bg-primary hover:text-white hover:scale-110 transition-all cursor-pointer">
                          <LinkIcon className="h-4 w-4" />
                        </div>
                      ))}
                    </div>
                  </div>
               </CardContent>
            </Card>

            <Card className="border-border/50 bg-primary shadow-2xl shadow-primary/30 rounded-[2.5rem] overflow-hidden group">
               <CardContent className="p-10 space-y-6 text-primary-foreground relative">
                  <Sparkles className="absolute top-6 right-6 h-12 w-12 text-white/20 rotate-12 group-hover:scale-125 transition-transform" />
                  <h3 className="font-heading font-black text-3xl leading-tight">Think you've got what it takes?</h3>
                  <p className="text-white/80 font-bold leading-relaxed">
                     Join {club.name} and get access to high-impact projects, exclusive workshops, and a network of campus leaders.
                  </p>
                  <Button className="w-full h-14 rounded-2xl bg-white text-primary hover:bg-white/90 font-black text-lg shadow-xl shadow-black/10">
                    Submit Application
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
               </CardContent>
            </Card>
         </div>
      </div>
    </Shell>
  );
}

import { Separator } from "@/components/ui/separator";
