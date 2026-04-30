import NavBar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import AboutDoctor from "@/components/AboutDoctor";
import WhyChooseUs from "@/components/WhyChooseUs";
import PainManagement from "@/components/PainManagement";
import PainReliefJourney from "@/components/PainReliefJourney";
import DoctorProfile from "@/components/DoctorProfile";
import ConditionsTreat from "@/components/ConditionsTreat";
import QuoteSection from "@/components/QuoteSection";
import BookingSection from "@/components/BookingSection";
import MachineSlider from "@/components/MachineSliders";
import AmbulanceSection from "@/components/AmbulanceSection";

export default function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <AboutDoctor />
      <WhyChooseUs />
      <PainManagement />
      <PainReliefJourney />
      <DoctorProfile />
      <ConditionsTreat />
      <QuoteSection />
      <BookingSection />
      <MachineSlider />
      <AmbulanceSection />
      <Footer />
    </>
  );
}