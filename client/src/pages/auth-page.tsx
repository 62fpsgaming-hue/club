
import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sparkles, Users, Trophy } from "lucide-react";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "PARTICIPANT" as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      ...formData,
      name: formData.name || "Guest User",
      interests: ["Tech", "Design"],
    });
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Abstract Background Decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700" />

      <Card className="w-full max-w-md border-border/50 shadow-2xl relative z-10 backdrop-blur-xl bg-card/80">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
            <Sparkles className="h-6 w-6" />
          </div>
          <CardTitle className="text-3xl font-heading font-black tracking-tight">
            {isLogin ? "Welcome Back" : "Join ClubHub"}
          </CardTitle>
          <CardDescription className="text-base">
            The operating system for your campus life.
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="Alex Rivera" 
                  required 
                  className="rounded-xl h-11"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">College Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="alex@university.edu" 
                required 
                className="rounded-xl h-11"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>

            {!isLogin && (
              <div className="space-y-3">
                <Label>Choose Your Primary Role</Label>
                <RadioGroup 
                  defaultValue="PARTICIPANT" 
                  className="grid grid-cols-1 gap-3"
                  onValueChange={(val) => setFormData(prev => ({ ...prev, role: val as any }))}
                >
                  <Label
                    htmlFor="participant"
                    className="flex items-center gap-4 p-4 rounded-xl border border-border/50 hover:bg-secondary/50 cursor-pointer transition-all has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                  >
                    <RadioGroupItem value="PARTICIPANT" id="participant" className="sr-only" />
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">Participant</p>
                      <p className="text-xs text-muted-foreground">Discover and join events</p>
                    </div>
                  </Label>
                  
                  <Label
                    htmlFor="lead"
                    className="flex items-center gap-4 p-4 rounded-xl border border-border/50 hover:bg-secondary/50 cursor-pointer transition-all has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                  >
                    <RadioGroupItem value="LEAD" id="lead" className="sr-only" />
                    <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">Club Leader</p>
                      <p className="text-xs text-muted-foreground">Manage clubs and create events</p>
                    </div>
                  </Label>
                </RadioGroup>
              </div>
            )}

            <Button type="submit" className="w-full h-12 rounded-xl font-bold shadow-lg shadow-primary/20">
              {isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>
        </CardContent>
        
        <CardFooter className="flex justify-center border-t border-border/50 pt-6">
          <Button variant="link" className="text-sm font-bold" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "New here? Create an account" : "Already have an account? Sign in"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
