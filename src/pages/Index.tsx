import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Location from "@/components/Location";
import Feedback from "@/components/Feedback";
import Footer from "@/components/Footer";
import FaqChatbot from "@/components/FaqChatbot";

const Index = () => {
  return (
    <main className="bg-rangoon text-celeste min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Location />
      <Feedback />
      <Footer />
      <FaqChatbot />
    </main>
  );
};

export default Index;
