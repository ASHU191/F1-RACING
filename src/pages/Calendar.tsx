import { Layout } from '@/components/layout/Layout';
import { RaceCard } from '@/components/cards/RaceCard';
import { races } from '@/data/mockData';
import { Helmet } from 'react-helmet-async';
import { Calendar as CalendarIcon, Flag, Trophy } from 'lucide-react';

const Calendar = () => {
  const upcomingRaces = races.filter(r => r.status === 'upcoming');
  const completedRaces = races.filter(r => r.status === 'completed');

  return (
    <Layout>
      <Helmet>
        <title>F1 Race Calendar 2024 - Schedule & Results</title>
        <meta 
          name="description" 
          content="Complete Formula 1 race calendar for 2024. Upcoming races, past results, circuit information, and race times." 
        />
      </Helmet>
      
      <section className="pt-24 lg:pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <CalendarIcon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-primary font-racing text-sm uppercase tracking-widest">
                2024 Season
              </span>
            </div>
            <h1 className="font-racing text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
              Race Calendar
            </h1>
            <p className="text-muted-foreground text-lg">
              24 races across 5 continents. From street circuits to legendary tracks, 
              follow the entire Formula 1 season.
            </p>
          </div>

          {/* Season Progress */}
          <div className="card-premium p-6 mb-12">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <Flag className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Season Progress</p>
                  <p className="font-racing text-xl font-bold">
                    {completedRaces.length} of {races.length} Races Completed
                  </p>
                </div>
              </div>
              <div className="flex-1 max-w-md">
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-1000"
                    style={{ width: `${(completedRaces.length / races.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Next Race</p>
                <p className="font-racing text-lg font-bold text-primary">
                  {upcomingRaces[0]?.name || 'Season Complete'}
                </p>
              </div>
            </div>
          </div>

          {/* Upcoming Races */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <CalendarIcon className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-racing text-2xl font-bold uppercase tracking-wide">
                Upcoming Races
              </h2>
              <div className="flex-1 h-px bg-border/50 ml-4" />
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {upcomingRaces.map((race, index) => (
                <RaceCard key={race.id} race={race} index={index} />
              ))}
            </div>
          </div>

          {/* Completed Races */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Trophy className="w-5 h-5 text-muted-foreground" />
              </div>
              <h2 className="font-racing text-2xl font-bold uppercase tracking-wide text-muted-foreground">
                Completed Races
              </h2>
              <div className="flex-1 h-px bg-border/50 ml-4" />
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {completedRaces.map((race, index) => (
                <RaceCard key={race.id} race={race} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Calendar;
