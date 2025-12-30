import { Link } from 'react-router-dom';
import { ChevronRight, Trophy, Calendar, Users } from 'lucide-react';
import { drivers, races, teams } from '@/data/mockData';
import { DriverCard } from '@/components/cards/DriverCard';
import { RaceCard } from '@/components/cards/RaceCard';

export function FeaturedSection() {
  const topDrivers = drivers.slice(0, 4);
  const upcomingRaces = races.filter(r => r.status === 'upcoming').slice(0, 2);

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background via-card/50 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-racing text-sm uppercase tracking-widest mb-4 block">
            Current Season
          </span>
          <h2 className="font-racing text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
            Featured Content
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest standings, upcoming races, and driver performances
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Top Drivers */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-racing text-2xl font-bold uppercase tracking-wide">
                  Top Drivers
                </h3>
              </div>
              <Link 
                to="/racers" 
                className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {topDrivers.map((driver, index) => (
                <DriverCard key={driver.id} driver={driver} index={index} />
              ))}
            </div>
          </div>

          {/* Upcoming Races & Quick Stats */}
          <div className="space-y-8">
            {/* Upcoming Races */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-racing text-2xl font-bold uppercase tracking-wide">
                    Next Races
                  </h3>
                </div>
                <Link 
                  to="/calendar" 
                  className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
                >
                  Full Calendar <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {upcomingRaces.map((race, index) => (
                  <RaceCard key={race.id} race={race} index={index} />
                ))}
              </div>
            </div>

            {/* Team Champions */}
            <div className="card-premium p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-racing text-lg font-bold uppercase tracking-wide">
                  Constructor Leaders
                </h3>
              </div>
              
              <div className="space-y-3">
                {teams.slice(0, 3).map((team, index) => (
                  <Link
                    key={team.id}
                    to={`/teams/${team.id}`}
                    className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <span className="font-racing text-xl font-bold text-muted-foreground w-6">
                      {index + 1}
                    </span>
                    <div 
                      className="w-8 h-8 rounded flex items-center justify-center"
                      style={{ backgroundColor: team.color }}
                    >
                      <span className="font-racing text-sm font-bold text-white">
                        {team.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <span className="font-medium group-hover:text-primary transition-colors">
                        {team.name}
                      </span>
                    </div>
                    <span className="font-racing font-bold">{team.championships} WCC</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
