import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import LatestEpisodes from '@/components/LatestEpisodes';
import DiscussionBoard from '@/components/DiscussionBoard';
import MeetTheHosts from '@/components/MeetTheHosts';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      <LatestEpisodes />
      <DiscussionBoard />
      <MeetTheHosts />
      <Newsletter />
      <Footer />
    </main>
  );
}
