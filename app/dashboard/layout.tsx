"use client";
import Header from "@/components/Header";
import { NavigationProvider } from "../../lib/NavigationProvider";
import { Authenticated } from "convex/react";
import Sidebar from "@/components/Sidebar";
import { SignedIn } from "@clerk/nextjs";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NavigationProvider>
     <div className="flex h-screen bg-gray-50">
        <Authenticated>
          <Sidebar />
        </Authenticated>

        <div className="flex-1">
          <Header />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </NavigationProvider>
  );
}
