"use client";

import { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeaderNavItem = {
  label: string;
  href: string;
};

type SiteHeaderProps = {
  companyName: string;
  navigation: HeaderNavItem[];
};

export function SiteHeader({ companyName, navigation }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-20 border-b transition-colors duration-300",
        isScrolled
          ? "border-border/70 bg-white/95 shadow-sm backdrop-blur-sm"
          : "border-transparent bg-transparent bg-linear-to-br from-lime-100 via-white to-lime-50"
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
            <FaCheckCircle className="h-4 w-4" />
          </div>
          <p className="text-sm font-bold tracking-wide">{companyName}</p>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button size="sm" className="hidden md:inline-flex">
          Start a Project
        </Button>
      </div>
    </header>
  );
}
