
import { 
  Code, Palette, Cpu, Zap, BookOpen, Users, Trophy, Globe, 
  Calendar, CheckCircle2, Clock, BarChart3, Music, Dumbbell
} from "lucide-react";

export const currentUser = {
  name: "Alex Rivera",
  role: "Lead", // Roles: Student, Lead, Admin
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
    accentColor: "blue",
    status: "Recruiting",
    tags: ["Coding", "Hackathons", "AI/ML"]
  },
  {
    id: "canvas-society",
    name: "Canvas Society",
    category: "Cultural",
    description: "Where art meets innovation. Digital art, fine arts, and UI/UX.",
    logo: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 89,
    icon: Palette,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    accentColor: "pink",
    status: "Closed",
    tags: ["Art", "Design", "Exhibitions"]
  },
  {
    id: "sports-united",
    name: "Athletica",
    category: "Sports",
    description: "Excellence in every field. Join the campus sports legacy.",
    logo: "https://images.unsplash.com/photo-1461896756913-c8b40e725004?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 210,
    icon: Dumbbell,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    accentColor: "green",
    status: "Open",
    tags: ["Fitness", "Tournaments", "Cricket"]
  },
  {
    id: "orators",
    name: "Orators",
    category: "Literary",
    description: "Voice your opinion. Debate, MUNs, and public speaking.",
    logo: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    banner: "https://images.unsplash.com/photo-1475721027767-pqs?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    members: 74,
    icon: Users,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    accentColor: "amber",
    status: "Open",
    tags: ["Debate", "Speech", "MUN"]
  }
];

export const upcomingEvents = [
  {
    id: 1,
    title: "HackOverflow 2025",
    club: "Tech Syndicate",
    date: "MAR 15, 2025",
    time: "10:00 AM",
    location: "Main Auditorium",
    attendees: 340,
    type: "Hackathon",
    image: "https://images.unsplash.com/photo-1504384308090-c54be3855463?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 2,
    title: "Vivid UI Workshop",
    club: "Canvas Society",
    date: "MAR 15, 2025",
    time: "4:30 PM",
    location: "Studio 2B",
    attendees: 45,
    type: "Workshop",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 3,
    title: "Campus Cricket Cup",
    club: "Athletica",
    date: "MAR 18, 2025",
    time: "11:00 AM",
    location: "Main Ground",
    attendees: 120,
    type: "Tournament",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  }
];

export const recentAnnouncements = [
  {
    id: 1,
    title: "Core Team Applications Open",
    club: "TECH SYNDICATE",
    time: "JUST NOW",
    content: "We are looking for enthusiastic individuals to join our core team for the upcoming tenure. Submit by tonight."
  },
  {
    id: 2,
    title: "Cricket Tryouts Postponed",
    club: "ATHLETICA",
    time: "2h ago",
    content: "Due to rain, tryouts are moved to coming Saturday at the same venue. Stay tuned."
  },
  {
    id: 3,
    title: "Annual Fest Dates Announced",
    club: "STUDENT COUNCIL",
    time: "1 day ago",
    content: "Get ready for the biggest cultural fest of the year! Save the dates: April 10-12."
  }
];

export const stats = [
  { label: "Participation", value: "85%", icon: Zap, change: "+12%" },
  { label: "Active Clubs", value: "24", icon: Trophy, change: "On Track" },
  { label: "Events Done", value: "156", icon: Calendar, change: "+5" },
  { label: "Global Visits", value: "12k", icon: Globe, change: "Live" },
];
