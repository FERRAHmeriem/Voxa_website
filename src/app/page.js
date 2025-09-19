import HeroSection from "@/components/heroSection";
import Challenge from "@/components/challenge";
import Solution from "@/components/solution";
import Services from "@/components/services";
import Agents from "@/components/agents";
import About from "@/components/about"
import Getintouch from "@/components/getintouch";

export default function Home() {
  return (
    <div >
      <HeroSection/>
      <Challenge/>
      <Solution/>
      <Services/>
      <Agents/>
      <About/>
      <Getintouch/>
    </div>
  );
}
