import type { ReactNode } from "react";
import Sidebar from "@/components/Navigation/Sidebar";
import TopBar from "@/components/Navigation/TopMenu";

const ProtectedLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto p-1">{children}</main>
      </div>
    </div>
  );
};

export default ProtectedLayout;
