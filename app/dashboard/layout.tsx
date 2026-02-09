import { Sidebar } from "@/components/layout/sidebar";
import { ProfileDropdown } from "@/components/layout/profile-dropdown";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex">
        {/* Sidebar - hidden on mobile */}
        <aside className="hidden w-72 shrink-0 md:block">
          <div className="sticky top-16 h-[calc(100vh-4rem)]">
            <Sidebar />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          <div className="flex items-center justify-end border-b bg-background px-6 py-3">
            <ProfileDropdown />
          </div>
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
