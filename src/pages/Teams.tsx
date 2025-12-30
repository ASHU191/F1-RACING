import { Layout } from '@/components/layout/Layout';
import { TeamCard } from '@/components/cards/TeamCard';
import { teams } from '@/data/mockData';
import { Helmet } from 'react-helmet-async';
import { Flag } from 'lucide-react';

const Teams = () => {
  return (
    <Layout>
      <Helmet>
        <title>F1 Teams 2024 - Constructors & Racing Teams</title>
        <meta 
          name="description" 
          content="Explore Formula 1 constructors and racing teams. Team profiles, championship history, drivers, and technical specifications." 
        />
      </Helmet>
      
      <section className="pt-24 lg:pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Flag className="w-6 h-6 text-primary" />
              </div>
              <span className="text-primary font-racing text-sm uppercase tracking-widest">
                Constructors
              </span>
            </div>
            <h1 className="font-racing text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
              F1 Teams
            </h1>
            <p className="text-muted-foreground text-lg">
              The legendary racing teams competing for the Constructors' Championship. 
              Engineering excellence meets racing heritage.
            </p>
          </div>

          {/* Teams Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team, index) => (
              <TeamCard key={team.id} team={team} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Teams;
