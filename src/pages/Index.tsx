import React from "react";
import { Hero } from "@/components/Hero";
import { WorkExperience } from "@/components/WorkExperience";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { VisualNotes } from "@/components/VisualNotes";

const Index: React.FC = () => {
  return (
    <>
      <Hero />
      <WorkExperience />
      <About />
      <Services />
      <Testimonials />
      <VisualNotes />
    </>
  );
};

export default Index;
