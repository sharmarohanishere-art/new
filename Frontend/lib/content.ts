import { Globe, Lock, Shield, Zap } from "lucide-react";

export type HomeFeature = {
  icon: typeof Zap;
  title: string;
  desc: string;
};

export const HOME_COPY = {
  hero: {
    status: "Systems Operational",
    title: "Privacy-Focused",
    highlight: "Cloud Computing",
    description:
      "Instant deployment of high-performance RDP and VPS servers. 100% Private. Admin Access. Crypto Accepted.",
    cta: "View Pricing",
    features: [
      { icon: Zap, title: "Instant Setup", desc: "< 5 mins" },
      { icon: Lock, title: "100% Private", desc: "No logs" },
      { icon: Shield, title: "DDoS Protected", desc: "Layer 4" },
      { icon: Globe, title: "Global", desc: "Multi-location" },
    ] as HomeFeature[],
  },
  regionsBanner: {
    label: "Available Regions:",
    locations: [
      { city: "Amsterdam", flag: "🇳🇱" },
      { city: "Miami", flag: "🇺🇸" },
      { city: "Warsaw", flag: "🇵🇱" },
      { city: "New Jersey", flag: "🇺🇸" },
      { city: "Frankfurt", flag: "🇩🇪" },
    ],
  },
  footerNote: "RDP.sh Clone",
};

export type WizardOption = { id: string; name: string; icon: string };
export type WizardLocation = { id: string; city: string; country: string; flag: string };

export const WIZARD_COPY = {
  osOptions: [
    { id: "win10", name: "Windows 10", icon: "🪟" },
    { id: "win11", name: "Windows 11", icon: "🪟" },
    { id: "server22", name: "Win Server 2022", icon: "🛡️" },
    { id: "ubuntu", name: "Ubuntu 22.04", icon: "🐧" },
  ] as WizardOption[],
  locations: [
    { id: "ams", city: "Amsterdam", country: "NL", flag: "🇳🇱" },
    { id: "mia", city: "Miami", country: "USA", flag: "🇺🇸" },
    { id: "waw", city: "Warsaw", country: "PL", flag: "🇵🇱" },
  ] as WizardLocation[],
  provisioning: {
    heading: "Provisioning Server...",
    logMessages: [
      (os: string) => `> Mounting ${os} ISO...`,
      () => "> Configuring Network (1Gbps)...",
      () => "> Finalizing setup...",
    ],
    successTitle: "Server Deployed!",
    successSubtitle: "Access credentials have been sent to your email.",
  },
};

export const DASHBOARD_COPY = {
  heroTitle: "Overview",
  heroSubtitle: "Welcome back, Alex. Here is your infrastructure status.",
};
