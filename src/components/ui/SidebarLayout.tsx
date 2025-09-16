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
import Link from "next/link";
// import { useAppSelector } from "@/lib/store/hooks";
import { usePathname, useRouter } from "next/navigation";

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter()
  const showSidebar = pathname !== "/" && pathname !== "/auth/login"; 
  // const {authData} = useAppSelector((store)=>store.auth)
  const handleLogOut = ()=>{
    router.push("/auth/login")
  }

  return (
    <SidebarProvider>
      <div className="flex w-full h-screen">
        {showSidebar && (
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center justify-center h-16 px-4 border-b border-green-600 border-opacity-20">
                  <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                          <i className="fas fa-graduation-cap text-green-600 text-xl"></i>
                      </div>
                      <div className="h-auto w-48">
                          <h1 className="text-green-600 font-bold text-lg"> The Digital Pathshala</h1>
                          <p className="text-green-600 text-opacity-70 text-xs">Learning Platform</p>
                      </div>
                  </div>
              </div>
            </SidebarHeader>

            <SidebarContent className="mt-4">
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-5">
                    <SidebarMenuItem>
                      <Link href="/teacher/dashboard"><SidebarMenuButton className="hover:bg-green-600 bg-accent text-lg transition-transform duration-500 hover:-translate-y-1 hover:text-white text-green-600 active">Dashboard</SidebarMenuButton></Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <Link href="/teacher/dashboard/courses"><SidebarMenuButton className="hover:bg-green-600 bg-accent text-lg transition-transform duration-500 hover:-translate-y-1 hover:text-white text-green-600">My Courses</SidebarMenuButton></Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <Link href="/teacher/dashboard/students"><SidebarMenuButton className="hover:bg-green-600 bg-accent text-lg transition-transform duration-500 hover:-translate-y-1 hover:text-white text-green-600">Students</SidebarMenuButton></Link>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarSeparator />
            </SidebarContent>

            <SidebarFooter>
                <div className="px-4 pb-4">
                    <Link href="/teacher/dashboard/personal-details" id="about-link" className="text-green-600 flex items-center space-x-3 px-4 py-3 rounded-lg transition-transform duration-200 hover:text-white hover:bg-green-600 hover:translate-y-1">
                    <i className="fas fa-id-card w-5"></i>

                        <span>Personal Details</span>
                    </Link>
                </div>

                <div className="px-4 pb-4">
                    <Link href="/teacher/dashboard/about" id="about-link" className="text-green-600 flex items-center space-x-3 px-4 py-3 rounded-lg transition-transform duration-200 hover:text-white hover:bg-green-600 hover:translate-y-1">
                        <i className="fas fa-info-circle w-5"></i>
                        <span>About Us</span>
                    </Link>
                </div>
                <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
                <div className="p-4 border-t border-green-700 border-opacity-20">
                    <button onClick={handleLogOut} className="text-green-600 w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:text-white hover:bg-green-600 hover:bg-opacity-1 transition-colors">
                        <i className="fas fa-sign-out-alt w-5"></i>
                        <span>Logout</span>
                    </button>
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
