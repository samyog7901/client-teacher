"use client";

import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  SidebarFooter,
  SidebarRail,
  SidebarInset,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showSidebar = pathname !== "/" && pathname !== "/auth/login"; 

  return (
    <SidebarProvider>
      <div className="flex w-full h-screen">
        {showSidebar && (
          <Sidebar>
            <SidebarHeader>
              <h2 className="font-bold text-lg">Teacher Dashboard</h2>
            </SidebarHeader>

            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>Dashboard</SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>Courses</SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>Students</SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarSeparator />
            </SidebarContent>

            <SidebarFooter>

                <div className="px-4 pb-4">
                    <a href="#about" id="about-link" className="sidebar-item text-black flex items-center space-x-3 px-4 py-3 rounded-lg hover:text-white hover:bg-green-600">
                        <i className="fas fa-info-circle w-5"></i>
                        <span>About Us</span>
                    </a>
                </div>
                <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
                <div className="p-4 border-t border-green-700 border-opacity-20">
                    <a href="/logOut" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:text-white hover:bg-green-600 hover:bg-opacity-1 transition-colors">
                        <i className="fas fa-sign-out-alt w-5"></i>
                        <span>Logout</span>
                    </a>
                </div>
             
            </SidebarFooter>

            <SidebarRail />
          </Sidebar>
        )}

        {showSidebar && (
          <SidebarTrigger className="relative top-0.5 left-2 z-50 border rounded-md bg-white shadow p-2" />
        )}

        <SidebarInset>{children}</SidebarInset>
      </div>
    </SidebarProvider>
  );
}
