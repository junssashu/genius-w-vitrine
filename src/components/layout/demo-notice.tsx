"use client";

import { useT } from "@/components/providers/preferences-context";

/** Tells visitors of the portfolio demo what is real, what is a sample, and who built it. */
export const DemoNotice = () => {
  const { demo } = useT();
  return (
    <aside data-demo-notice aria-label={demo.label} className="border-b border-ivory/10">
      <div className="container-edit py-4 flex flex-col gap-1 text-sm leading-relaxed text-ivory/80 lg:flex-row lg:items-baseline lg:justify-between lg:gap-12">
        <p className="max-w-2xl">
          <strong className="font-medium text-gold-bright">{demo.label}.</strong> {demo.notice}
        </p>
        <p className="lg:max-w-xs">{demo.credit}</p>
      </div>
    </aside>
  );
};
