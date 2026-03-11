import Navbar from "@/components/common/Navbar";
import AboutFirm from "@/components/home/AboutFirm";
import Hero from "@/components/home/Hero";
import HotTopics from "@/components/home/HotTopics";
import InspirationAndInsight from "@/components/home/InspirationAndInsight";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative ">
      {/* <div className="absolute left-0 top-0 w-full z-50">
        <Navbar />
      </div> */}
      <Navbar/>
      <Hero />
      <HotTopics />
      <AboutFirm />
      <InspirationAndInsight/>
    </div>
  );
}