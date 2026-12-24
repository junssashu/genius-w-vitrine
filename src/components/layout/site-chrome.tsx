"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isDemo } from "@/lib/demo";
import { cn } from "@/lib/cn";

const ADMIN_PATH = "/admin";

interface SiteChromeProps {
  nav: ReactNode;
  banner: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

/**
 * Public header, banner and footer around the page. The admin area brings its own sidebar, so it
 * gets none of them. In the demo the admin is off and `/admin` is an ordinary public page.
 */
export function SiteChrome({ nav, banner, footer, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = !isDemo && (pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`));

  return (
    <>
      {isAdmin ? null : nav}
      <div className={cn(!isAdmin && "pt-20 lg:pt-24")}>
        {isAdmin ? null : banner}
        <main id="main" tabIndex={-1} className="relative">
          {children}
        </main>
      </div>
      {isAdmin ? null : footer}
    </>
  );
}
