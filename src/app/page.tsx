import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TherapeuticAreas from "@/components/TherapeuticAreas";
import Products from "@/components/Products";
import EnquiryDialog from "@/components/EnquiryDialog";
import {
  About,
  Approach,
  Footer,
  PartnerCta,
  TrustStrip,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <TherapeuticAreas />
        <Products />
        <Approach />
        <PartnerCta />
      </main>
      <EnquiryDialog />
    </>
  );
}
