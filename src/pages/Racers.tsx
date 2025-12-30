import { Layout } from '@/components/layout/Layout';
import { DriverCard } from '@/components/cards/DriverCard';
import { drivers } from '@/data/mockData';
import { Helmet } from 'react-helmet-async';
import { Users } from 'lucide-react';

const Racers = () => {
  return (
    <Layout>
      <Helmet>
        <title>F1 Drivers 2024 - Racing Champions & Profiles</title>
        <meta 
          name="description" 
          content="Meet the Formula 1 drivers of 2024. Explore driver profiles, statistics, career wins, and team affiliations." 
        />
      </Helmet>
      
      <section className="pt-24 lg:pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <span className="text-primary font-racing text-sm uppercase tracking-widest">
                2024 Season
              </span>
            </div>
            <h1 className="font-racing text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
              F1 Drivers
            </h1>
            <p className="text-muted-foreground text-lg">
              The world's best racing drivers competing at the pinnacle of motorsport. 
              Explore their stats, achievements, and team affiliations.
            </p>
          </div>

          {/* Drivers Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {drivers.map((driver, index) => (
              <DriverCard key={driver.id} driver={driver} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Racers;
