
import Shell from "@/components/layout/Shell";
import { upcomingEvents } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, MapPin, Clock, Filter } from "lucide-react";

export default function Events() {
  return (
    <Shell>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
             <h1 className="text-3xl font-heading font-bold tracking-tight">Events Hub</h1>
             <p className="text-muted-foreground">Don't miss out on what's happening around campus.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <CalendarIcon className="mr-2 h-4 w-4" /> Calendar View
            </Button>
            <Button>
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          {upcomingEvents.map((event) => (
             <Card key={event.id} className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row">
                   {/* Date Box */}
                   <div className="hidden md:flex flex-col items-center justify-center w-24 bg-secondary/30 border-r border-border/50 p-4 text-center">
                      <span className="text-sm font-medium text-muted-foreground uppercase">{event.date.split(" ")[0]}</span>
                      <span className="text-3xl font-bold font-heading">{event.date.split(" ")[1].replace(",", "")}</span>
                   </div>

                   {/* Image (Mobile Only) */}
                   <div className="md:hidden h-40 w-full relative">
                      <img src={event.image} className="w-full h-full object-cover" />
                   </div>

                   {/* Content */}
                   <div className="flex-1 p-6 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-2">
                         <Badge variant="outline" className="mb-2">{event.type}</Badge>
                         <Badge variant={event.attendees > 100 ? "destructive" : "secondary"}>
                           {event.attendees > 100 ? "Filling Fast" : "Open"}
                         </Badge>
                      </div>
                      
                      <h3 className="text-xl font-heading font-bold mb-1 group-hover:text-primary transition-colors">{event.title}</h3>
                      <p className="text-muted-foreground mb-4">Hosted by <span className="text-foreground font-medium">{event.club}</span></p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {event.time}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {event.location}</span>
                      </div>
                   </div>

                   {/* Action */}
                   <div className="p-6 flex items-center justify-center border-t md:border-t-0 md:border-l border-border/50 bg-secondary/10">
                      <Button className="w-full md:w-auto">Register Now</Button>
                   </div>
                </div>
             </Card>
          ))}
        </div>
      </div>
    </Shell>
  );
}
