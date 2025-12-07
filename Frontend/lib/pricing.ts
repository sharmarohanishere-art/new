export interface Region {
  id: string;
  name: string;
  flag: string;
  ping: string; // Static fallback text (e.g. "Coming Soon")
  testUrl?: string;
  showPing: boolean; // <--- NEW TOGGLE
}

export const REGIONS: Region[] = [
  { 
    id: "nj", 
    name: "New Jersey", 
    flag: "🇺🇸", 
    ping: "Popular", 
    testUrl: "https://nj-us-ping.vultr.com/favicon.ico",
    showPing: false // <--- TRUE: Shows real-time latency
  }, 
  { 
    id: "nl", 
    name: "Netherlands", 
    flag: "🇳🇱", 
    ping: "Coming Soon", 
    testUrl: "",
    showPing: false // <--- FALSE: Shows "Coming Soon" text
  }, 
];

// ... (Plans remain the same)
export interface Plan {
  id: string;
  name: string;
  cpu: string;
  ram: string;
  storage: string;
  uplink: string;
  bandwidth: string;
  price: string;
  currency: string;
  status: "Available" | "Sold Out" | "Restocking";
}

export const PLANS: Record<string, Plan[]> = {
  nj: [
    {
      id: "rdp-reg-nj",
      name: "RDP-Regular",
      cpu: "2x Epyc 7350 cores",
      ram: "6GB RAM",
      storage: "40GB NVMe",
      uplink: "1G",
      bandwidth: "Unlimited",
      price: "10.00",
      currency: "€",
      status: "Available",
    },
    {
      id: "rdp-biz-nj",
      name: "RDP-Business",
      cpu: "4x Epyc 7350 cores",
      ram: "8GB RAM",
      storage: "60GB NVMe",
      uplink: "1G",
      bandwidth: "Unlimited",
      price: "20.00",
      currency: "€",
      status: "Available",
    },
    {
      id: "rdp-prem-nj",
      name: "RDP-Premium",
      cpu: "8x Epyc 7350 cores",
      ram: "12GB RAM",
      storage: "80GB NVMe",
      uplink: "1G",
      bandwidth: "Unlimited",
      price: "35.00",
      currency: "€",
      status: "Available",
    },
    {
      id: "rdp-ent-nj",
      name: "RDP-Enterprise",
      cpu: "10x Epyc 7350 cores",
      ram: "12GB RAM",
      storage: "140GB NVMe",
      uplink: "1G",
      bandwidth: "Unlimited",
      price: "60.00",
      currency: "€",
      status: "Available",
    },
    {
      id: "rdp-end-nj",
      name: "RDP-Endgame",
      cpu: "10x Epyc 7350 cores",
      ram: "36GB RAM",
      storage: "140GB NVMe",
      uplink: "1G",
      bandwidth: "Unlimited",
      price: "80.00",
      currency: "€",
      status: "Available",
    },
  ],
  nl: [],
};