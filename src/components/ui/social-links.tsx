"use client";

import { Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "./brand-icons";
import { brand } from "@/lib/brand";
import { isDemo } from "@/lib/demo";
import { useT } from "@/components/providers/preferences-context";
import { cn } from "@/lib/cn";

type Props = { className?: string; variant?: "row" | "column" };

const ICON_SIZE = 16;
const ITEM_CLASS = "link-underline icon-row text-ivory/80 hover:text-gold-bright transition-colors";

export const SocialLinks = ({ className, variant = "row" }: Props) => {
  const t = useT();
  const s = t.social;
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-3", variant === "column" && "flex-col", className)}>
      <li>
        <a href={brand.socials.instagram} target="_blank" rel="noopener noreferrer me" aria-label={s.instagramAria} className={ITEM_CLASS}>
          <InstagramIcon size={ICON_SIZE} /> Instagram
        </a>
      </li>
      <li>
        <a href={brand.socials.facebook} target="_blank" rel="noopener noreferrer me" aria-label={s.facebookAria} className={ITEM_CLASS}>
          <FacebookIcon size={ICON_SIZE} /> Facebook
        </a>
      </li>
      {isDemo ? null : (
        <li>
          <a href={`mailto:${brand.email}`} aria-label={`${s.emailAria} : ${brand.email}`} className={ITEM_CLASS}>
            <Mail size={ICON_SIZE} aria-hidden /> {brand.email}
          </a>
        </li>
      )}
    </ul>
  );
};
