import { ReactNode } from "react";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-zinc-950 min-h-screen">
      {/* You can add a Home-specific Banner or Announcement bar here */}
      {children}
    </div>
  );
}