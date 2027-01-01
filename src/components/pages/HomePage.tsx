import React from "react";
import SumsHero from "@/components/ui/SumsHero";
import SumsMarquee from "@/components/ui/SumsMarquee";
import SumsManifesto from "@/components/ui/SumsManifesto";
import SumsStats from "@/components/ui/SumsStats";
import SumsServices from "@/components/ui/SumsServices";
import SumsWork from "@/components/ui/SumsWork";
import SumsProcess from "@/components/ui/SumsProcess";
import SumsStudio from "@/components/ui/SumsStudio";
import SumsFaq from "@/components/ui/SumsFaq";
import SumsCTA from "@/components/ui/SumsCTA";

export default function HomePage() {
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <SumsHero />
      <SumsMarquee />
      <SumsManifesto />
      <SumsStats />
      <SumsServices />
      <SumsWork />
      <SumsProcess />
      <SumsStudio />
      <SumsFaq />
      <SumsCTA />
    </div>
  );
}
