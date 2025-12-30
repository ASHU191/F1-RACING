import { Layout } from '@/components/layout/Layout';
import { driverStandings, teamStandings } from '@/data/mockData';
import { Helmet } from 'react-helmet-async';
import { Trophy, Users, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

const Standings = () => {
  const getChangeIcon = (change: 'up' | 'down' | 'same') => {
    switch (change) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getPositionStyle = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 2:
        return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
      case 3:
        return 'bg-amber-600/20 text-amber-600 border-amber-600/30';
      default:
        return 'bg-secondary text-muted-foreground border-border/50';
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>F1 Standings 2024 - Driver & Constructor Championships</title>
        <meta 
          name="description" 
          content="Live Formula 1 standings for 2024. Driver championship points, constructor standings, wins, and race results." 
        />
      </Helmet>
      
      <section className="pt-24 lg:pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <span className="text-primary font-racing text-sm uppercase tracking-widest">
                Championships
              </span>
            </div>
            <h1 className="font-racing text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
              Standings
            </h1>
            <p className="text-muted-foreground text-lg">
              Track the battle for both World Championships. Points, positions, and the fight for glory.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Driver Standings */}
            <div className="card-premium overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-racing text-xl font-bold uppercase tracking-wide">
                      Driver Championship
                    </h2>
                    <p className="text-sm text-muted-foreground">World Drivers' Championship</p>
                  </div>
                </div>
              </div>
              
              <div className="divide-y divide-border/30">
                {driverStandings.map((standing, index) => (
                  <div
                    key={standing.name}
                    className={cn(
                      'flex items-center gap-4 p-4 transition-colors duration-300',
                      'hover:bg-secondary/50 group'
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Position */}
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center font-racing font-bold text-lg border',
                      getPositionStyle(standing.position)
                    )}>
                      {standing.position}
                    </div>
                    
                    {/* Driver Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate group-hover:text-primary transition-colors">
                        {standing.name}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">{standing.team}</p>
                    </div>
                    
                    {/* Change Indicator */}
                    <div className="hidden sm:flex items-center justify-center w-8">
                      {getChangeIcon(standing.change)}
                    </div>
                    
                    {/* Wins */}
                    <div className="text-center px-3">
                      <p className="font-racing font-bold">{standing.wins}</p>
                      <p className="text-xs text-muted-foreground">WINS</p>
                    </div>
                    
                    {/* Points */}
                    <div className="text-right min-w-[60px]">
                      <p className="font-racing text-xl font-bold text-primary">{standing.points}</p>
                      <p className="text-xs text-muted-foreground">PTS</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Constructor Standings */}
            <div className="card-premium overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-racing text-xl font-bold uppercase tracking-wide">
                      Constructor Championship
                    </h2>
                    <p className="text-sm text-muted-foreground">World Constructors' Championship</p>
                  </div>
                </div>
              </div>
              
              <div className="divide-y divide-border/30">
                {teamStandings.map((standing, index) => (
                  <div
                    key={standing.name}
                    className={cn(
                      'flex items-center gap-4 p-4 transition-colors duration-300',
                      'hover:bg-secondary/50 group'
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Position */}
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center font-racing font-bold text-lg border',
                      getPositionStyle(standing.position)
                    )}>
                      {standing.position}
                    </div>
                    
                    {/* Team Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate group-hover:text-primary transition-colors">
                        {standing.name}
                      </p>
                    </div>
                    
                    {/* Change Indicator */}
                    <div className="hidden sm:flex items-center justify-center w-8">
                      {getChangeIcon(standing.change)}
                    </div>
                    
                    {/* Wins */}
                    <div className="text-center px-3">
                      <p className="font-racing font-bold">{standing.wins}</p>
                      <p className="text-xs text-muted-foreground">WINS</p>
                    </div>
                    
                    {/* Points */}
                    <div className="text-right min-w-[60px]">
                      <p className="font-racing text-xl font-bold text-primary">{standing.points}</p>
                      <p className="text-xs text-muted-foreground">PTS</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Points Legend */}
          <div className="mt-12 card-premium p-6">
            <h3 className="font-racing text-lg font-bold uppercase tracking-wide mb-4">
              Points System
            </h3>
            <div className="flex flex-wrap gap-4">
              {[
                { pos: '1st', pts: 25 },
                { pos: '2nd', pts: 18 },
                { pos: '3rd', pts: 15 },
                { pos: '4th', pts: 12 },
                { pos: '5th', pts: 10 },
                { pos: '6th', pts: 8 },
                { pos: '7th', pts: 6 },
                { pos: '8th', pts: 4 },
                { pos: '9th', pts: 2 },
                { pos: '10th', pts: 1 },
              ].map((item) => (
                <div 
                  key={item.pos}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50"
                >
                  <span className="text-sm text-muted-foreground">{item.pos}</span>
                  <span className="font-racing font-bold text-primary">{item.pts}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/30">
                <span className="text-sm text-primary">Fastest Lap</span>
                <span className="font-racing font-bold text-primary">+1</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Standings;
