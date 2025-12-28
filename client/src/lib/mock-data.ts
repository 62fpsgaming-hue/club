
import { 
  Code, Palette, Cpu, Zap, BookOpen, Users, Trophy, Globe, 
  Calendar, CheckCircle2, Clock, BarChart3
} from "lucide-react";

export const currentUser = {
  name: "Alex Rivera",
  role: "Student",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  studentId: "2023CS104"
};

export const clubs = [
  {
    id: "tech-club",
    name: "Tech Syndicate",
    category: "Technical",
    description: "The official coding and technology club. We build things that matter.",
    logo: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 142,
    icon: Code,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    status: "Recruiting",
    tags: ["Coding", "Hackathons", "AI/ML"]
  },
  {
    id: "design-society",
    name: "Canvas Society",
    category: "Cultural",
    description: "Where art meets innovation. Digital art, fine arts, and UI/UX.",
    logo: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 89,
    icon: Palette,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    status: "Closed",
    tags: ["Art", "Design", "Exhibitions"]
  },
  {
    id: "robotics-core",
    name: "RoboCore",
    category: "Technical",
    description: "Building the future of automation. Drones, bots, and embedded systems.",
    logo: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 56,
    icon: Cpu,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    status: "Recruiting",
    tags: ["Robotics", "Hardware", "IoT"]
  },
  {
    id: "debate-club",
    name: "Orators",
    category: "Literary",
    description: "Voice your opinion. Debate, MUNs, and public speaking.",
    logo: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1475721027767-pqs?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 74,
    icon: Users,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    status: "Open",
    tags: ["Debate", "Speech", "MUN"]
  },
  {
    id: "entrepreneurship",
    name: "E-Cell",
    category: "Startup",
    description: "Fostering the spirit of entrepreneurship. From idea to IPO.",
    logo: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 110,
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    status: "Recruiting",
    tags: ["Business", "Startup", "Finance"]
  }
];

export const upcomingEvents = [
  {
    id: 1,
    title: "HackOverflow 2025",
    club: "Tech Syndicate",
    date: "Mar 15, 2025",
    time: "10:00 AM",
    location: "Main Auditorium",
    attendees: 340,
    type: "Hackathon",
    image: "https://images.unsplash.com/photo-1504384308090-c54be3855463?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 2,
    title: "UI/UX Workshop",
    club: "Canvas Society",
    date: "Mar 18, 2025",
    time: "2:00 PM",
    location: "Lab 3",
    attendees: 45,
    type: "Workshop",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 3,
    title: "Startup Pitch Day",
    club: "E-Cell",
    date: "Mar 22, 2025",
    time: "11:00 AM",
    location: "Seminar Hall",
    attendees: 120,
    type: "Competition",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  }
];

export const recentAnnouncements = [
  {
    id: 1,
    title: "Core Team Applications Open",
    club: "Tech Syndicate",
    time: "2 hours ago",
    content: "We are looking for enthusiastic individuals to join our core team for the 2025-26 tenure."
  },
  {
    id: 2,
    title: "Annual Fest Dates Announced",
    club: "Student Council",
    time: "1 day ago",
    content: "Get ready for the biggest cultural fest of the year! Save the dates: April 10-12."
  }
];

export const stats = [
  { label: "Active Clubs", value: "24", icon: Trophy, change: "+2 this month" },
  { label: "Total Events", value: "156", icon: Calendar, change: "+12% vs last sem" },
  { label: "Active Members", value: "2.4k", icon: Users, change: "85% participation" },
  { label: "Platform Visits", value: "12k", icon: Globe, change: "+1.2k today" },
];
