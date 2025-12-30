import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedSection } from '@/components/sections/FeaturedSection';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>F1 Racing - The Pinnacle of Motorsport</title>
        <meta 
          name="description" 
          content="Experience Formula 1 racing at its finest. Live standings, race calendar, driver profiles, and team information for the world's fastest motorsport." 
        />
      </Helmet>
      
      <HeroSection />
      <FeaturedSection />
    </Layout>
  );
};

export default Index;
