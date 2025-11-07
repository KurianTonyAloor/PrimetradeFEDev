"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
// You can optionally add icons from lucide-react
// import { LayoutDashboard, User, LogOut } from "lucide-react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname(); // Hook to get the current URL

  const handleSignOut = () => {
    localStorage.removeItem("token");
    router.push("/"); // Redirect to homepage
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* --- Sidebar --- */}
      <motion.nav
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="hidden md:flex flex-col w-64 bg-white shadow-lg"
      >
        <div className="flex items-center justify-center h-20 border-b">
          <h1 className="text-2xl font-bold text-blue-600">Your App</h1>
        </div>
        
        {/* Navigation Links */}
        <div className="flex-1 p-4 space-y-2">
          <SidebarLink
            href="/dashboard"
            text="Dashboard"
            active={pathname === "/dashboard"}
            // icon={<LayoutDashboard size={20} />}
          />
          <SidebarLink
            href="/dashboard/profile"
            text="Profile"
            active={pathname === "/dashboard/profile"}
            // icon={<User size={20} />}
          />
        </div>
        
        {/* Sign Out Button */}
        <div className="p-4 border-t">
          <button
            onClick={handleSignOut}
            className="w-full py-3 px-4 flex items-center justify-start text-lg font-medium text-gray-600 rounded-lg hover:bg-red-100 hover:text-red-700 transition-colors"
          >
            {/* <LogOut size={20} className="mr-3" /> */}
            Sign Out
          </button>
        </div>
      </motion.nav>

      {/* --- Main Content Area --- */}
      {/* This is where your page.tsx (Dashboard) or profile/page.tsx (Profile) will be rendered */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}

// Helper component for sidebar links
function SidebarLink({ href, text, active = false, icon }: { href: string; text: string; active?: boolean; icon?: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`flex items-center py-3 px-4 rounded-lg text-lg font-medium transition-colors ${
        active
          ? "bg-blue-600 text-white shadow-md"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {/* {icon && <span className="mr-3">{icon}</span>} */}
      {text}
    </Link>
  );
}