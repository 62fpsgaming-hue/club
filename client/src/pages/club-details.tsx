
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
  CheckCircle2, AlertCircle
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function ClubDetails() {
  const [match, params] = useRoute("/club/:id");
  const clubId = params?.id;
  const club = clubs.find(c => c.id === clubId) || clubs[0]; // Fallback for mockup

  return (
    <Shell>
      {/* Hero Header */}
      <div className="relative rounded-3xl overflow-hidden mb-8 border border-border/50 bg-card">
         <div className="h-48 md:h-64 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <img src={club.banner} className="w-full h-full object-cover" alt="Banner" />
         </div>
         
         <div className="px-6 md:px-10 pb-6 md:pb-10 relative z-20 flex flex-col md:flex-row items-start md:items-end gap-6 -mt-12 md:-mt-16">
            <div className={`h-24 w-24 md:h-32 md:w-32 rounded-2xl ${club.bgColor} ${club.color} flex items-center justify-center border-4 border-background shadow-xl`}>
               <club.icon className="h-10 w-10 md:h-14 md:w-14" />
            </div>
            
            <div className="flex-1">
               <div className="flex items-center gap-2 mb-1">
                 <Badge variant="outline" className="bg-background/50 backdrop-blur text-foreground border-border">{club.category}</Badge>
                 <Badge variant="secondary" className={club.status === "Recruiting" ? "text-green-600 bg-green-500/10" : ""}>{club.status}</Badge>
               </div>
               <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight">{club.name}</h1>
               <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {club.members} Members</span>
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Founded 2018</span>
               </div>
            </div>

            <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
               <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
               {club.status === "Recruiting" ? (
                  <Button className="flex-1 md:flex-none">Apply Now</Button>
               ) : (
                  <Button variant="secondary" className="flex-1 md:flex-none">Contact Lead</Button>
               )}
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Main Content */}
         <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="overview" className="w-full">
               <TabsList className="w-full justify-start h-auto p-1 bg-transparent border-b border-border rounded-none mb-6">
                  <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3">Overview</TabsTrigger>
                  <TabsTrigger value="events" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3">Events</TabsTrigger>
                  <TabsTrigger value="team" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3">Team</TabsTrigger>
                  <TabsTrigger value="projects" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3">Projects</TabsTrigger>
               </TabsList>
               
               <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div>
                     <h2 className="text-xl font-heading font-semibold mb-4">About Us</h2>
                     <p className="text-muted-foreground leading-relaxed">
                        {club.description} We are a community of passionate individuals dedicated to pushing the boundaries of what's possible in the field of {club.category.toLowerCase()}. 
                        Our mission is to foster innovation, collaboration, and learning through hands-on projects, workshops, and competitions.
                     </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <Card className="bg-secondary/10 border-border/50">
                        <CardContent className="p-6">
                           <h3 className="font-semibold mb-2 flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Our Mission</h3>
                           <p className="text-sm text-muted-foreground">To empower students with practical skills and provide a platform for showcasing their talent.</p>
                        </CardContent>
                     </Card>
                     <Card className="bg-secondary/10 border-border/50">
                        <CardContent className="p-6">
                           <h3 className="font-semibold mb-2 flex items-center gap-2"><AlertCircle className="h-4 w-4 text-primary" /> Who can join?</h3>
                           <p className="text-sm text-muted-foreground">Open to all students from all years who have a keen interest in {club.tags[0]} and {club.tags[1]}.</p>
                        </CardContent>
                     </Card>
                  </div>
               </TabsContent>
               
               <TabsContent value="events">
                  <div className="text-center py-10 text-muted-foreground">
                    <Calendar className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p>Upcoming events will be listed here.</p>
                  </div>
               </TabsContent>
               <TabsContent value="team">
                  <div className="text-center py-10 text-muted-foreground">
                    <Users className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p>Core team members.</p>
                  </div>
               </TabsContent>
            </Tabs>
         </div>

         {/* Sidebar Stats */}
         <div className="space-y-6">
            <Card className="border-border/50">
               <CardHeader>
                  <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Club Info</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-border/50">
                     <span className="text-sm text-muted-foreground">President</span>
                     <span className="text-sm font-medium">Jordan Lee</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                     <span className="text-sm text-muted-foreground">Meeting Day</span>
                     <span className="text-sm font-medium">Wednesdays, 5 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                     <span className="text-sm text-muted-foreground">Location</span>
                     <span className="text-sm font-medium">Room 304, Tech Block</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                     <span className="text-sm text-muted-foreground">Email</span>
                     <span className="text-sm font-medium text-primary cursor-pointer hover:underline">contact@{club.id}.edu</span>
                  </div>
               </CardContent>
            </Card>

            <Card className="border-border/50 bg-primary/5 border-primary/20">
               <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-2">Join {club.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                     Access exclusive workshops, mentorship, and project opportunities.
                  </p>
                  <Button className="w-full">Apply for Membership</Button>
               </CardContent>
            </Card>
         </div>
      </div>
    </Shell>
  );
}
