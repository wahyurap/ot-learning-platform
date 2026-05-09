import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />
      <main className="ml-56 min-h-screen">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
