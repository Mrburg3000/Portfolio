"use client";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "./sidebar";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface AppSidebarProps {
  activeSection: string;
  scrollTo: (id: string) => void;
}

const navItems = [
  { label: "Home", id: "home" },
  { label: "About Me", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "My Projects", id: "projects" },
];

export function AppSidebar({ activeSection, scrollTo }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <div className="flex h-screen w-63 flex-col bg-sidebar text-sidebar-foreground">
          {/* Avatar + Nome */}
          <div className="flex flex-col items-center pt-12 pb-10 px-6">
            <Avatar className="h-40 w-40 border-4 border-gray-800 shadow-xl">
              <AvatarImage src="/eu.jpg" alt="João Santos" />
              <AvatarFallback>JS</AvatarFallback>
            </Avatar>

            <h2 className="mt-6 text-2xl font-semibold">João Santos</h2>
          </div>

          {/* Menu de navegação */}
          <nav className="flex-1 px-3">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className={cn(
                        "flex w-full items-center justify-center px-4 py-4 text-lg font-medium rounded-lg transition-colors cursor-pointer",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60"
                      )}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Botão Contact Me */}
          <div className="p-5 border-t border-sidebar-border">
            <Button
              className="w-full h-14 text-lg font-semibold bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground rounded-full"
              onClick={() => scrollTo("contact")}
            >
              Contact Me
            </Button>
          </div>
        </div>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}