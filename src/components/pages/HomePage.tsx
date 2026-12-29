"use client";

import React from "react";
import SumsHero from "@/components/ui/SumsHero";
import SumsManifesto from "@/components/ui/SumsManifesto";
import SumsStackMap from "@/components/ui/SumsStackMap";
import SumsDarkBand from "@/components/ui/SumsDarkBand";
import SumsAskGraph from "@/components/ui/SumsAskGraph";
import SumsWork from "@/components/ui/SumsWork";
import SumsCTA from "@/components/ui/SumsCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      <SumsHero />
      <SumsManifesto />
      <SumsStackMap />
      <SumsDarkBand />
      <SumsAskGraph />
      <SumsWork />
      <SumsCTA />
    </div>
  );
}
