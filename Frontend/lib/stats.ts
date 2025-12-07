import { Wifi, Activity, Server, ShieldCheck } from "lucide-react";

export const NETWORK_STATS = [
  { 
    label: "Latency", 
    value: "14ms", 
    description: "average response time across primary routes",
    // Darker blue for light mode, Lighter blue for dark mode
    color: "text-blue-600 dark:text-blue-400", 
    icon: Wifi 
  },
  { 
    label: "Status", 
    value: "Active", 
    description: "with no active incidents reported",
    // Darker green for light mode, Neon green for dark mode
    color: "text-green-600 dark:text-green-400", 
    icon: Activity 
  },
  { 
    label: "Capacity", 
    value: "94%", 
    description: "resource utilization across compute pools",
    // Amber/Yellow for better contrast on white backgrounds
    color: "text-amber-600 dark:text-yellow-400", 
    icon: Server 
  },
  { 
    label: "Local Servers", 
    value: "4,210", 
    description: "active nodes distributed across secured centers",
    // Zinc-900 (Black-ish) for light mode, White/Zinc-100 for dark mode
    color: "text-zinc-900 dark:text-zinc-100", 
    icon: ShieldCheck 
  },
];

// ... keep GLOBAL_STATS as is
export const GLOBAL_STATS = [
  { value: "100%", label: "Uptime SLA" },
  { value: "167,730", label: "Deployed Servers" },
  { value: "168,993", label: "Happy Clients" },
];