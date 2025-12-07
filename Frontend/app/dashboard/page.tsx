"use client";
import { Activity, Cpu, HardDrive, MoreVertical, Plus, Server, Terminal, Wifi } from "lucide-react";
import { motion } from "framer-motion";
import { DASHBOARD_COPY } from "@/lib/content";

const SERVERS = [
  { id: "srv-01", name: "NJ-Core-01", ip: "192.168.1.10", region: "New Jersey", status: "Running", cpu: 45, ram: 60 },
  { id: "srv-02", name: "AMS-Edge-04", ip: "10.0.5.22", region: "Amsterdam", status: "Running", cpu: 12, ram: 34 },
  { id: "srv-03", name: "DB-Cluster-01", ip: "172.16.0.5", region: "New Jersey", status: "Stopped", cpu: 0, ram: 0 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      
      {/* Title & Action */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{DASHBOARD_COPY.heroTitle}</h1>
          <p className="text-zinc-400 text-sm">{DASHBOARD_COPY.heroSubtitle}</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-900/20">
          <Plus className="w-4 h-4" /> Deploy Server
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Servers", value: "2", total: "/ 5", icon: Server, color: "text-blue-400" },
          { label: "Monthly Cost", value: "$45.00", total: "USD", icon: Activity, color: "text-green-400" },
          { label: "Total CPU Core", value: "12", total: "Cores", icon: Cpu, color: "text-purple-400" },
          { label: "Bandwidth", value: "1.2", total: "TB", icon: Wifi, color: "text-yellow-400" },
        ].map((stat, i) => (
          <div key={i} className="bg-[#0A0A0A] border border-white/5 p-5 rounded-xl hover:border-white/10 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-xs text-zinc-500 font-mono">Realtime</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {stat.value} <span className="text-sm text-zinc-500 font-normal">{stat.total}</span>
            </div>
            <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Active Servers List */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-bold text-white text-sm">Active Instances</h3>
          <button className="text-xs text-blue-400 hover:text-blue-300">View All</button>
        </div>
        <table className="w-full text-left text-sm text-zinc-400">
          <thead className="bg-white/[0.02] text-zinc-500 font-medium border-b border-white/5">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">IP Address</th>
              <th className="px-6 py-3">Region</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Load</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {SERVERS.map((server) => (
              <tr key={server.id} className="group hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-zinc-800 border border-white/5">
                      <Terminal className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{server.name}</div>
                      <div className="text-xs">{server.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-xs">{server.ip}</td>
                <td className="px-6 py-4">{server.region}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${
                    server.status === 'Running' 
                      ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                      : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${server.status === 'Running' ? 'bg-green-500 animate-pulse' : 'bg-zinc-500'}`} />
                    {server.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 w-24 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${server.cpu}%` }} />
                    </div>
                    <span className="text-xs font-mono">{server.cpu}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-white transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
