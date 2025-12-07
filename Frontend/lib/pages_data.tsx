import { LinuxVisual, WindowsVisual } from '@/components/services/Visuals';

export const PAGES_DATA = {
  windows: {
    title: "Windows VPS",
    subtitle: "Remote Desktop Solutions",
    description: "Powerful Windows Server 2019/2022 instances with full Admin RDP access. Optimized for .NET applications, Forex trading, SEO tools, and remote office work.",
    heroBadge: "RDP ENABLED",
    visual: <WindowsVisual />,
    features: [
      { 
        title: "Admin RDP Access", 
        desc: "Connect instantly via Remote Desktop Protocol (RDP) with full Administrator privileges. It feels just like your local PC." 
      },
      { 
        title: "Windows Server 2022", 
        desc: "Licensed and activated Windows Server editions. Optimized for stability, security, and compatibility with modern apps." 
      },
      { 
        title: "Forex & SEO Optimized", 
        desc: "Low-latency connections to major financial exchanges. Perfect for running MT4/MT5 bots or 24/7 SEO crawlers." 
      },
      { 
        title: "NVMe Performance", 
        desc: "Experience a lag-free desktop environment. Fast disk I/O means your applications launch instantly and run smoothly." 
      },
      { 
        title: "Dedicated Resources", 
        desc: "No noisy neighbors. RAM and CPU cores are reserved exclusively for your instance to guarantee consistent performance." 
      },
      { 
        title: "Easy Scaling", 
        desc: "Need more RAM? Upgrade your plan instantly through our dashboard without losing your data or IP address." 
      },
    ]
  },
  
  linux: {
    title: "Linux VPS",
    subtitle: "High-performance KVM instances",
    description: "Deploy scalable, open-source environments in seconds. Full root access, choice of 6+ distros, and unmetered bandwidth for developers who need raw power.",
    heroBadge: "KVM VIRTUALIZATION",
    visual: <LinuxVisual />, // The illustration we created
    features: [
      { 
        title: "Full Root Access", 
        desc: "Complete control over your kernel and OS. Install custom software, configure firewalls, and tweak network settings without restrictions." 
      },
      { 
        title: "NVMe Storage", 
        desc: "Enterprise-grade NVMe SSDs ensure your databases and applications run up to 10x faster than traditional SSD hosting." 
      },
      { 
        title: "DDoS Protection", 
        desc: "Always-on 10Tbps+ global protection filters out malicious traffic instantly, keeping your services online during attacks." 
      },
      { 
        title: "Multiple Distros", 
        desc: "One-click OS re-installs. Choose from Ubuntu 22.04, Debian 11, CentOS Stream, AlmaLinux, and Rocky Linux." 
      },
      { 
        title: "Cloud-Init Ready", 
        desc: "Automate your deployments. Pass user-data scripts at launch to pre-configure users, SSH keys, and packages." 
      },
      { 
        title: "Unmetered 1Gbps", 
        desc: "No surprise bills. Enjoy a dedicated 1Gbps port with fair-usage unmetered bandwidth for high-traffic apps." 
      },
    ]
  }
};
