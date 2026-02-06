"use client";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
} from "./sidebar"
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "./button";

const navItems = [
  { label: "Home", href: "/", color: true },
  { label: "About", href: "/sobre" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
];


export function AppSidebar() {
 const pathname = usePathname();
    
    
    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <div className="flex h-screen w-63 flex-col bg-sidebar text-white">
                    {/* Avatar + Nome */}
                    <div className="flex flex-col items-center pt-12 pb-10 px-6">
                        <Avatar className="h-40 w-40 border-4 border-gray-800 shadow-xl">
                            <AvatarImage src="/eu.jpg" alt="João Santos" />
                            <AvatarFallback>JS</AvatarFallback>
                        </Avatar>

                        <h2 className="mt-6 text-2xl font-semibold">
                            João Santos
                        </h2>
                    </div>

                    {/* Menu de navegação */}
                    <nav className="flex-1 px-3">
                        <ul className="space-y-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                "flex items-center justify-center px-4 py-4 text-lg font-medium rounded-lg transition-colors",
                                                isActive
                                                    ? "bg-gray-900 text-white"
                                                    : "text-white hover:text-primary hover:bg-gray-900/60",
                                                item.color && "text-primary hover:text-primary"
                                            )}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Botão de contato grande */}
                    <div className="p-5 border-t border-sidebar-border">
                        <Button
                            asChild
                            className="w-full h-14 text-lg font-semibold bg-sidebar-primary hover:bg-sidebar-primary-hover text-white rounded-full"
                        >
                            <Link href="/contact">
                                Contact Me
                            </Link>
                        </Button>
                    </div>
                </div>


            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}