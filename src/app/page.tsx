import React from "react";
import HeroSection from "@/components/home/HeroSection";
import OccasionSection from "@/components/home/OccasionSection";
import BestsellingCakes from "@/components/home/BestsellingCakes";
import ExpressDeliverySection from "@/components/home/ExpressDeliverySection";
import FlowersAndCombosSection from "@/components/home/FlowersAndCombosSection";
import CustomCakeSection from "@/components/home/CustomCakeSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ReviewsSection from "@/components/home/ReviewsSection";
import AboutSection from "@/components/home/AboutSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OccasionSection />
      <BestsellingCakes />
      <ExpressDeliverySection />
      <FlowersAndCombosSection />
      <CustomCakeSection />
      <WhyChooseUs />
      <ReviewsSection />
      <AboutSection />
    </>
  );
}
