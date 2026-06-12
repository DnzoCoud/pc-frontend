import type { ReactNode } from 'react';

import {
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { useLogout } from '@/hooks/useLogout';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const { logout } = useLogout();

  return (
    <SidebarProvider>
      <DashboardSidebar onLogout={logout} />

      <SidebarInset>
        <main className="p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}