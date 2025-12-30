import { Race } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Calendar, Clock, MapPin, Trophy, Flag } from 'lucide-react';

interface RaceCardProps {
  race: Race;
  index?: number;
}

export function RaceCard({ race, index = 0 }: RaceCardProps) {
  const isUpcoming = race.status === 'upcoming';
  const raceDate = new Date(race.date);
  const month = raceDate.toLocaleDateString('en-US', { month: 'short' });
  const day = raceDate.getDate();
  const year = raceDate.getFullYear();

  return (
    <div
      className={cn(
        'group relative',
        'animate-fade-in'
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={cn(
        'card-premium relative overflow-hidden',
        isUpcoming && 'border-primary/30'
      )}>
        {/* Status Badge */}
        <div className={cn(
          'absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider',
          isUpcoming 
            ? 'bg-primary/20 text-primary border border-primary/30' 
            : 'bg-secondary text-muted-foreground'
        )}>
          {isUpcoming ? 'Upcoming' : 'Completed'}
        </div>

        {/* Round Number */}
        <div className="absolute top-4 left-4">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Round</span>
          <span className="font-racing text-3xl font-bold text-foreground ml-2">
            {race.round.toString().padStart(2, '0')}
          </span>
        </div>

        <div className="relative p-6 pt-16">
          {/* Date Block */}
          <div className="flex items-start gap-4 mb-6">
            <div className={cn(
              'flex flex-col items-center justify-center w-16 h-16 rounded-lg',
              isUpcoming ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
            )}>
              <span className="font-racing text-2xl font-bold">{day}</span>
              <span className="text-xs uppercase">{month}</span>
            </div>
            
            <div className="flex-1">
              <h3 className="font-racing text-xl font-bold text-foreground mb-1 uppercase tracking-wide">
                {race.name}
              </h3>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{race.country}</span>
              </div>
            </div>
          </div>

          {/* Circuit Info */}
          <div className="mb-4 pb-4 border-b border-border/50">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Flag className="w-4 h-4" />
              <span className="text-sm">{race.circuit}</span>
            </div>
          </div>

          {/* Race Time or Winner */}
          {isUpcoming ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm">{race.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm">{race.time} GMT</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Winner</span>
                <p className="font-racing text-lg font-bold">{race.winner}</p>
              </div>
            </div>
          )}
        </div>

        {/* Upcoming Race Glow */}
        {isUpcoming && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        )}
      </div>

      {/* Timeline Connector */}
      {index < 7 && (
        <div className="hidden md:block absolute left-8 -bottom-8 w-0.5 h-8 bg-border/50" />
      )}
    </div>
  );
}
