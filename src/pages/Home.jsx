import React from "react";
import HeroSection from "../components/home/HeroSection";
import WhatWeDoSection from "../components/home/WhatWeDoSection";
import ImpactStats from "../components/home/ImpactStats";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <WhatWeDoSection />
      <ImpactStats />
    </div>
  );
}