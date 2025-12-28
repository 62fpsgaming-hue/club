
import Shell from "@/components/layout/Shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Folder, FileText, Download, MoreVertical, 
  Search, Upload, Clock, File 
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  Table, TableBody, TableCell, TableHead, 
  TableHeader, TableRow 
} from "@/components/ui/table";

export default function Resources() {
  const files = [
    { name: "Sponsorship_Proposal_Template_2025.docx", type: "Document", size: "2.4 MB", date: "2 days ago", author: "Sarah Jenkins" },
    { name: "Event_Budget_Guidelines.pdf", type: "PDF", size: "1.1 MB", date: "1 week ago", author: "Admin" },
    { name: "Club_Constitution_v4.pdf", type: "PDF", size: "4.5 MB", date: "1 month ago", author: "Council" },
    { name: "Design_Assets_Pack.zip", type: "Archive", size: "156 MB", date: "1 month ago", author: "Design Team" },
    { name: "Meeting_Minutes_Feb.docx", type: "Document", size: "450 KB", date: "1 month ago", author: "Secretary" },
  ];

  const folders = ["Event Playbooks", "Financial Reports", "Branding Assets", "Legal & Compliance"];

  return (
    <Shell>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div>
              <h1 className="text-3xl font-heading font-bold tracking-tight">Resource Vault</h1>
              <p className="text-muted-foreground">Central repository for all club documentation, assets, and playbooks.</p>
           </div>
           <div className="flex gap-2">
              <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Upload</Button>
              <Button><Folder className="mr-2 h-4 w-4" /> New Folder</Button>
           </div>
        </div>

        {/* Search & Filter */}
        <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border/50">
           <Search className="h-4 w-4 text-muted-foreground" />
           <Input placeholder="Search files and folders..." className="border-none bg-transparent focus-visible:ring-0 px-0" />
        </div>

        {/* Folders */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {folders.map(folder => (
              <Card key={folder} className="cursor-pointer hover:border-primary/50 hover:bg-secondary/20 transition-all">
                 <CardContent className="p-4 flex items-center gap-3">
                    <Folder className="h-8 w-8 text-primary fill-primary/20" />
                    <span className="font-medium text-sm">{folder}</span>
                 </CardContent>
              </Card>
           ))}
        </div>

        {/* Files Table */}
        <Card className="border-border/50">
           <CardHeader>
              <CardTitle className="text-lg">Recent Files</CardTitle>
           </CardHeader>
           <CardContent>
              <Table>
                 <TableHeader>
                    <TableRow className="hover:bg-transparent">
                       <TableHead>Name</TableHead>
                       <TableHead>Type</TableHead>
                       <TableHead>Size</TableHead>
                       <TableHead>Modified</TableHead>
                       <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                 </TableHeader>
                 <TableBody>
                    {files.map((file) => (
                       <TableRow key={file.name} className="group cursor-pointer">
                          <TableCell className="font-medium flex items-center gap-2">
                             <File className="h-4 w-4 text-muted-foreground" />
                             {file.name}
                          </TableCell>
                          <TableCell>{file.type}</TableCell>
                          <TableCell>{file.size}</TableCell>
                          <TableCell className="text-muted-foreground">{file.date}</TableCell>
                          <TableCell className="text-right">
                             <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <Download className="h-4 w-4" />
                             </Button>
                             <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                             </Button>
                          </TableCell>
                       </TableRow>
                    ))}
                 </TableBody>
              </Table>
           </CardContent>
        </Card>
      </div>
    </Shell>
  );
}
