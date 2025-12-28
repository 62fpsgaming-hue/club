
import Shell from "@/components/layout/Shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, CheckCircle2, Circle, Clock, MoreHorizontal } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Collaboration() {
  const tasks = [
    { id: 1, title: "Finalize Venue Booking", tag: "Logistics", status: "Done", assignee: "AR" },
    { id: 2, title: "Design Social Media Posters", tag: "Design", status: "In Progress", assignee: "SJ" },
    { id: 3, title: "Send Speaker Invitations", tag: "Outreach", status: "Todo", assignee: "MK" },
    { id: 4, title: "Prepare Budget Report", tag: "Finance", status: "Todo", assignee: "AR" },
  ];

  const channels = ["# general", "# announcements", "# random", "# event-planning", "# tech-team"];

  return (
    <Shell>
      <div className="h-[calc(100vh-8rem)] grid grid-cols-1 lg:grid-cols-4 gap-6">
         
         {/* Channels Sidebar */}
         <Card className="hidden lg:flex flex-col border-border/50 h-full">
            <CardHeader className="pb-2">
               <CardTitle className="text-lg">Tech Syndicate</CardTitle>
               <p className="text-xs text-muted-foreground">Workspace</p>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
               <div className="space-y-1">
                  {channels.map(channel => (
                     <Button key={channel} variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary">
                        {channel}
                     </Button>
                  ))}
               </div>
               
               <div className="mt-8">
                  <h4 className="text-xs font-semibold text-muted-foreground mb-3 px-2 uppercase">Direct Messages</h4>
                  <div className="space-y-2">
                     {["Sarah Jenkins", "Mike Ross", "Rachel Green"].map(name => (
                        <div key={name} className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-secondary/50 cursor-pointer">
                           <Avatar className="h-6 w-6">
                              <AvatarFallback>{name[0]}</AvatarFallback>
                           </Avatar>
                           <span className="text-sm">{name}</span>
                           <span className="h-2 w-2 rounded-full bg-green-500 ml-auto" />
                        </div>
                     ))}
                  </div>
               </div>
            </CardContent>
         </Card>

         {/* Task Board */}
         <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 h-full overflow-hidden">
            {/* Column 1: Todo */}
            <div className="flex flex-col h-full bg-secondary/10 rounded-xl p-4 border border-border/50">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold flex items-center gap-2">
                     <Circle className="h-4 w-4 text-muted-foreground" /> To Do
                  </h3>
                  <Badge variant="secondary">2</Badge>
               </div>
               <ScrollArea className="flex-1 pr-2">
                  <div className="space-y-3">
                     {tasks.filter(t => t.status === "Todo").map(task => (
                        <TaskCard key={task.id} task={task} />
                     ))}
                     <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                        <Plus className="mr-2 h-4 w-4" /> Add Task
                     </Button>
                  </div>
               </ScrollArea>
            </div>

            {/* Column 2: In Progress */}
            <div className="flex flex-col h-full bg-secondary/10 rounded-xl p-4 border border-border/50">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold flex items-center gap-2">
                     <Clock className="h-4 w-4 text-blue-500" /> In Progress
                  </h3>
                  <Badge variant="secondary">1</Badge>
               </div>
               <ScrollArea className="flex-1 pr-2">
                  <div className="space-y-3">
                     {tasks.filter(t => t.status === "In Progress").map(task => (
                        <TaskCard key={task.id} task={task} />
                     ))}
                  </div>
               </ScrollArea>
            </div>

            {/* Column 3: Done */}
            <div className="flex flex-col h-full bg-secondary/10 rounded-xl p-4 border border-border/50">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold flex items-center gap-2">
                     <CheckCircle2 className="h-4 w-4 text-green-500" /> Done
                  </h3>
                  <Badge variant="secondary">1</Badge>
               </div>
               <ScrollArea className="flex-1 pr-2">
                  <div className="space-y-3">
                     {tasks.filter(t => t.status === "Done").map(task => (
                        <TaskCard key={task.id} task={task} />
                     ))}
                  </div>
               </ScrollArea>
            </div>
         </div>
      </div>
    </Shell>
  );
}

function TaskCard({ task }: { task: any }) {
   return (
      <Card className="cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors">
         <CardContent className="p-3">
            <div className="flex justify-between items-start mb-2">
               <Badge variant="outline" className="text-[10px] h-5">{task.tag}</Badge>
               <Button variant="ghost" size="icon" className="h-6 w-6"><MoreHorizontal className="h-3 w-3" /></Button>
            </div>
            <p className="font-medium text-sm mb-3">{task.title}</p>
            <div className="flex justify-between items-center">
               <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-[10px]">{task.assignee}</AvatarFallback>
               </Avatar>
               <span className="text-[10px] text-muted-foreground">Due Tomorrow</span>
            </div>
         </CardContent>
      </Card>
   );
}
