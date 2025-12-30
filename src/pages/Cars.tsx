import { Layout } from '@/components/layout/Layout';
import { CarCard } from '@/components/cards/CarCard';
import { cars } from '@/data/mockData';
import { Helmet } from 'react-helmet-async';
import { Gauge } from 'lucide-react';

const Cars = () => {
  return (
    <Layout>
      <Helmet>
        <title>F1 Cars 2024 - Technical Specifications & Performance</title>
        <meta 
          name="description" 
          content="Explore the cutting-edge Formula 1 cars of 2024. Technical specifications, engine power, top speeds, and aerodynamic details." 
        />
      </Helmet>
      
      <section className="pt-24 lg:pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Gauge className="w-6 h-6 text-primary" />
              </div>
              <span className="text-primary font-racing text-sm uppercase tracking-widest">
                2024 Machines
              </span>
            </div>
            <h1 className="font-racing text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
              F1 Cars
            </h1>
            <p className="text-muted-foreground text-lg">
              The fastest and most technologically advanced racing machines on the planet. 
              Over 1000 horsepower of pure engineering excellence.
            </p>
          </div>

          {/* Info Banner */}
          <div className="card-premium p-6 mb-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="hidden sm:block w-1 h-12 bg-primary rounded-full" />
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Hover for 3D Effect</p>
                <p className="font-racing text-lg">Move your cursor over the cards to explore</p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="text-center">
                <p className="font-racing text-3xl font-bold text-primary">1000+</p>
                <p className="text-xs text-muted-foreground uppercase">Horsepower</p>
              </div>
              <div className="text-center">
                <p className="font-racing text-3xl font-bold">370</p>
                <p className="text-xs text-muted-foreground uppercase">km/h Max</p>
              </div>
              <div className="text-center">
                <p className="font-racing text-3xl font-bold">798</p>
                <p className="text-xs text-muted-foreground uppercase">kg Weight</p>
              </div>
            </div>
          </div>

          {/* Cars Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cars;
