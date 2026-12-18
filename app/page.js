import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import VideoSection from '@/components/VideoSection';
import PhotoGallery from '@/components/PhotoGallery';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <PhotoGallery />
        <VideoSection />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
