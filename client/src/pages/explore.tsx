
import Shell from "@/components/layout/Shell";
import { clubs } from "@/lib/mock-data";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Users } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Explore() {
  const [search, setSearch] = useState("");
  const categories = ["All", "Technical", "Cultural", "Sports", "Literary", "Startup", "Social"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(search.toLowerCase()) || 
                          club.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || club.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Shell>
      <div className="space-y-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-heading font-bold tracking-tight">Explore Clubs</h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover groups that share your passion. From robotics to debating, find your community here.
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
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
             <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
             <Input 
                placeholder="Search for clubs..." 
                className="pl-9 rounded-full bg-secondary/50 border-transparent focus:border-primary focus:bg-background"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
             />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <Link key={club.id} href={`/club/${club.id}`}>
              <Card className="group h-full flex flex-col overflow-hidden hover:shadow-lg hover:shadow-primary/5 hover:border-primary/50 transition-all duration-300 cursor-pointer">
                <div className="h-32 w-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                  <img src={club.banner} alt={club.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 z-20">
                     <Badge variant={club.status === "Recruiting" ? "default" : "secondary"} className="backdrop-blur-md">
                        {club.status}
                     </Badge>
                  </div>
                </div>
                
                <CardHeader className="relative pt-0 pb-2">
                   <div className={`h-16 w-16 rounded-xl -mt-8 mx-auto md:mx-0 ${club.bgColor} ${club.color} flex items-center justify-center border-4 border-background shadow-sm z-20`}>
                      <club.icon className="h-8 w-8" />
                   </div>
                   <div className="text-center md:text-left mt-2">
                     <h3 className="font-heading font-bold text-xl">{club.name}</h3>
                     <p className="text-sm text-primary font-medium">{club.category}</p>
                   </div>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {club.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {club.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs font-normal text-muted-foreground bg-secondary/30">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="border-t border-border/50 pt-4 text-xs text-muted-foreground flex justify-between items-center">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" /> {club.members} Members
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform text-primary font-medium flex items-center gap-1">
                    View Club <ArrowIcon />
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

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 6H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
