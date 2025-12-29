
import { clubs, upcomingEvents } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import Shell from "@/components/layout/Shell";
import { useAuth } from "@/hooks/use-auth";

export default function Explore() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const categories = ["All", "Technical", "Cultural", "Sports", "Literary", "Startup", "Social"];
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter based on search/category and Role restrictions
  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(search.toLowerCase()) || 
                          club.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || club.category === activeCategory;
    
    // In a real app, we might hide clubs the user is already leading
    // But for a participant or explorer, they should see all.
    return matchesSearch && matchesCategory;
  });

  return (
    <Shell>
      <div className="space-y-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-heading font-black tracking-tight">Discover Communities</h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            {user?.role === "LEAD" 
              ? "See how other clubs are operating or find potential collaborators for joint events."
              : "Find your tribe. From technical innovation to cultural expression, explore what's happening on campus."}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between sticky top-16 z-10 bg-background/95 backdrop-blur py-4 border-b border-border/50">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
            {categories.map(cat => (
              <Button 
                key={cat} 
                variant={activeCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className="rounded-full font-bold"
              >
                {cat}
              </Button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
             <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
             <Input 
                placeholder="Search for clubs..." 
                className="pl-9 rounded-full bg-secondary/50 border-transparent focus:border-primary focus:bg-background h-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
             />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredClubs.map((club) => (
            <Link key={club.id} href={`/club/${club.id}`}>
              <Card className="card-hover group h-full flex flex-col overflow-hidden cursor-pointer border-border/50 bg-card/50 backdrop-blur">
                <div className="h-40 w-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                  <img src={club.banner} alt={club.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 z-20">
                     <Badge className={cn("backdrop-blur-md border-none font-black text-[10px] uppercase tracking-wider shadow-lg", 
                        club.status === "Recruiting" ? "bg-emerald-500 text-white" : "bg-secondary text-foreground")}>
                        {club.status}
                     </Badge>
                  </div>
                </div>
                
                <CardHeader className="relative pt-0 pb-2">
                   <div className={cn("h-16 w-16 rounded-2xl -mt-8 flex items-center justify-center border-4 border-background shadow-xl z-20 transition-transform group-hover:scale-110", 
                      club.bgColor, club.color)}>
                      <club.icon className="h-8 w-8" />
                   </div>
                   <div className="mt-4">
                     <h3 className="font-heading font-black text-xl group-hover:text-primary transition-colors">{club.name}</h3>
                     <p className="text-xs text-primary font-black uppercase tracking-widest">{club.category}</p>
                   </div>
                </CardHeader>
                
                <CardContent className="flex-1 pt-2">
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                    {club.description}
                  </p>
                </CardContent>
                
                <CardFooter className="border-t border-border/50 pt-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground flex justify-between items-center">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" /> {club.members} Members
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform text-primary flex items-center gap-1">
                    View <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}

import { cn } from "@/lib/utils";
