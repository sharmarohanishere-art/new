import { Server, Globe, Shield, Zap, Cpu, HardDrive, Wifi, Lock, Layers, Monitor, TerminalSquare } from 'lucide-react';

export const SITE_CONFIG = {
  promoBar: {
    enabled: true,
    message: "Limited Time Offer: Save 10% on New Purchase",
    ctaLabel: "WELCOME10",
    ctaHref: "#pricing",
    dismissible: true,
  },
  popup: {
    enabled: true,
    title: "Stay Updated",
    message: "Get the latest FlashRDP updates and promos right in your inbox.",
    dismissible: true,
    dontShowAgain: true,
  },
  navbar: {
    links: [
      { label: "Home", href: "/" },
      { 
        label: "Pricing", 
        href: "#pricing",
        dropdown: [
          { 
            label: "Windows Servers", 
            desc: "Unmetered Windows RDPs", 
            icon: Monitor, 
            href: "/windows_rdp" // <--- UPDATED LINK
          },
          { 
            label: "Linux VPS", 
            desc: "Unmetered Linux servers", 
            icon: TerminalSquare, 
            href: "/linux_vps" // <--- UPDATED LINK
          },
        ]
      },
      { label: "Help", href: "/help" },
      { label: "Contact", href: "#" },
    ],
  },
  // ... (keep the rest of your hero, pricing, stats config exactly as it is)
  hero: {
    badge: "100% privacy focused hosting",
    title: "100% privacy",
    titleSuffix: "focused hosting",
    description: "Cloud provider backed by EU-legislation and high quality standards from The Netherlands 🇳🇱, Miami 🇺🇸 and Poland 🇵🇱",
    stats: [
      { icon: Server, label: "168k+ deployed servers" },
      { icon: Zap, label: "100% uptime" },
      { icon: Globe, label: "5min setup time" },
    ]
  },
  pricing: {
    title: "Choose Your Perfect Plan",
    subtitle: "High-performance Windows RDP servers with full admin access, instant setup, and 24/7 support",
    locations: [
      { id: "ams", name: "Amsterdam", flag: "🇳🇱", ping: "160.78 ms" },
      { id: "mia", name: "Miami", flag: "🇺🇸", ping: "333.08 ms" },
      { id: "waw", name: "Warsaw", flag: "🇵🇱", ping: "164.16 ms" },
    ],
    plans: [
      { name: "RDP-Regular", cpu: "2x Epyc 7350 cores", ram: "6GB RAM", storage: "40GB NVME", uplink: "1G", bandwidth: "Unlimited", price: "€10.00" },
      { name: "RDP-Business", cpu: "4x Epyc 7350 cores", ram: "8GB RAM", storage: "60GB NVME", uplink: "1G", bandwidth: "Unlimited", price: "€20.00" },
      { name: "RDP-Premium", cpu: "8x Epyc 7350 cores", ram: "12GB RAM", storage: "80GB NVMe", uplink: "1G", bandwidth: "Unlimited", price: "€35.00" },
      { name: "RDP-Enterprise", cpu: "10x Epyc 7350 cores", ram: "12GB RAM", storage: "140GB NVME", uplink: "1G", bandwidth: "Unlimited", price: "€60.00" },
      { name: "RDP-Endgame", cpu: "10x Epyc 7350 cores", ram: "36GB RAM", storage: "140GB NVMe", uplink: "1G", bandwidth: "Unlimited", price: "€80.00" },
    ]
  },
  features: [
    { title: "High Uptime", desc: "Our infrastructure guarantees an uptime of 99.9%. Guaranteed." },
    { title: "Operating Systems", desc: "We offer a wide variety of OS: Windows Server 2019, 2025, Debian, Ubuntu, RockyLinux, CentOS." },
    { title: "Innovative Platform", desc: "New, modern and intuitive hypervisor platform powered by KVM with kernel level virtualization." },
    { title: "100% Privacy", desc: "Privacy guaranteed, we do not care who you are. We've got a long history and serious understanding of anonymity." },
    { title: "Powerful Support", desc: "Our dedicated support team always gets back to you within a few hours, usually within minutes." },
    { title: "DDoS Protection", desc: "All our servers include free Layer 4 DDoS protection which automatically vacuums your traffic." },
    { title: "Unlimited Bandwidth", desc: "You are not paying extra for bandwidth. All servers come with unlimited bandwidth." },
    { title: "Instant Setup", desc: "Everything is delivered fully automatic. Have your server ready within 5 minutes." },
    { title: "NVMe Storage", desc: "All our host nodes use NVMe M.2 disks to ensure the best performance." },
  ],
  infrastructure: {
    cards: [
      { icon: Cpu, title: "Enterprise-Grade Hardware", desc: "Standardised deployments with cutting-edge AMD EPYC processors and enterprise-grade hardware." },
      { icon: HardDrive, title: "High-Availability Block Storage", desc: "Ceph-backed NVMe block storage with triple data replication provides unparalleled reliability." },
      { icon: Wifi, title: "Premium Connectivity", desc: "Our premium network incorporates a blend of top-tier carriers at each location, delivering low latency." },
    ]
  },
  controlPanel: {
    title: "Powerful Control Panel",
    desc: "A unique, in-house developed control panel offering advanced features that empower customers with complete data control.",
    features: [
      { title: "Unlimited reinstalls", desc: "Reinstall your server with a single click, choosing from a variety of operating systems." },
      { title: "Public API", desc: "Easily integrate RDP.sh Cloud with your applications and programmatically manage servers." }
    ]
  },
  stats: [
    { value: "100%", label: "Uptime" },
    { value: "167,730", label: "Deployed servers" },
    { value: "168,993", label: "Ticket replies" },
  ],
  footer: {
    columns: [
      { title: "PRODUCTS", links: ["Windows RDP", "Linux VPS"] },
      { title: "RESOURCES", links: ["Documentation", "Looking Glass", "API", "Blog"] },
      { title: "USEFUL LINKS", links: ["USA VPS", "Europe VPS", "Buy RDP", "Buy VPS", "Bluestacks VPS"] },
      { title: "COMPANY", links: ["Network", "Service Status", "Legal", "Privacy Policy", "Imprint"] },
    ]
  }
};
