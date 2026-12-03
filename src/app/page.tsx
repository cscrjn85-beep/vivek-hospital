import { Navbar } from "@/components/hospital/navbar";
import { Hero } from "@/components/hospital/hero";
import { About } from "@/components/hospital/about";
import { Departments } from "@/components/hospital/departments";
import { Doctors } from "@/components/hospital/doctors";
import { AppointmentForm } from "@/components/hospital/appointment-form";
import { Testimonials } from "@/components/hospital/testimonials";
import { Contact } from "@/components/hospital/contact";
import { Footer } from "@/components/hospital/footer";
import { EmergencyFloatingButton } from "@/components/hospital/emergency-button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Departments />
        <Doctors />
        <AppointmentForm />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <EmergencyFloatingButton />
    </div>
  );
}
