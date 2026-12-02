import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import DownloadBanner from "../components/DownloadBanner";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import QrModal from "../components/QrModal";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <DownloadBanner />
      <Faq />
      <Footer />
      <QrModal />
    </>
  );
}
