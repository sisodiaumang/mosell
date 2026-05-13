import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import HeroSection from "../components/HeroSection";
import ProblemSolutionSection from "../components/ProblemSolutionSection";
import HowItWorksSection from "../components/HowItWorksSection";
import UseCasesSection from "../components/UseCasesSection";
import AnimatedFeatureSection from "../components/AnimatedFeatureSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CallToActionSection from "../components/CallToActionSection";
import useInView from "../hooks/useInView";

const Home = () => {
  const [problemRef, problemVisible] = useInView();
  const [howRef, howVisible] = useInView();
  const [useCaseRef, useCaseVisible] = useInView();
  const [featureRef, featureVisible] = useInView();
  const [testRef, testVisible] = useInView();
  const [ctaRef, ctaVisible] = useInView();

  return (
    <div className="bg-white dark:bg-dark-blue">
      <Navbar />
      <div className="h-full">
      <HeroSection />
      </div>
      <div
        ref={problemRef}
        className={`opacity-0 duration-700 ${
          problemVisible ? "animate-slide-in-left opacity-100" : ""
        }`}
      >
        <ProblemSolutionSection />
      </div>

      <div
        ref={howRef}
        className={`opacity-0 duration-700 ${
          howVisible ? "animate-slide-in-right opacity-100" : ""
        }`}
      >
        <HowItWorksSection />
      </div>

      <div
        ref={useCaseRef}
        className={`opacity-0 duration-700 ${
          useCaseVisible ? "animate-slide-in-left opacity-100" : ""
        }`}
      >
        <UseCasesSection />
      </div>

      <div
        ref={featureRef}
        className={`opacity-0 duration-700 ${
          featureVisible ? "animate-slide-in-right opacity-100" : ""
        }`}
      >
      </div>

      <div
        ref={testRef}
        className={`opacity-0 duration-700 ${
          testVisible ? "animate-slide-in-left opacity-100" : ""
        }`}
      >
        <TestimonialsSection />
      </div>
      <AnimatedFeatureSection />
      <CallToActionSection />
    
      

      <Footer />
    </div>
  );
};

export default Home;
