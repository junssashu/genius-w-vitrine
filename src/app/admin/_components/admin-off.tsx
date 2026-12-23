"use client";

import { Button } from "@/components/ui/button";
import { useT } from "@/components/providers/preferences-context";

/** Replaces the login form in the portfolio demo, where the admin area is switched off. */
export const AdminOff = () => {
  const { demo, cta } = useT();
  return (
    <div className="max-w-md mx-auto py-16 flex flex-col items-start gap-6">
      <h1 className="t-2 text-balance">{demo.adminOff}</h1>
      <p className="text-ivory/80 leading-relaxed">{demo.adminOffText}</p>
      <Button href="/" variant="ghost">{cta.backToHome}</Button>
    </div>
  );
};
