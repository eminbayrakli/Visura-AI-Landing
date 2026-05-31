import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TransformShowcase from "./components/TransformShowcase";
import HowItWorks from "./components/HowItWorks";
import SocialProof from "./components/SocialProof";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div style={{minHeight:"100vh",background:"#0f0f13",color:"#e4e4f0"}}>
      <Navbar />
      <main>
        <Hero />
        <TransformShowcase />
        <HowItWorks />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
