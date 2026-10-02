
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import EditorialSection from "@/components/EditorialSection";
import CollectionsSection from "@/components/CollectionsSection";
import BrandStory from "@/components/BrandStory";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
const Home = () => {
  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <EditorialSection />
      <CollectionsSection />
        <BrandStory />
         <Newsletter />
         <Footer />
    </main>
  );
};

export default Home;

