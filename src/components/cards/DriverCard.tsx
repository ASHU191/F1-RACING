import { Link } from 'react-router-dom';
import { Driver } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Trophy, Flag, Medal } from 'lucide-react';

interface DriverCardProps {
  driver: Driver;
  index?: number;
}

export function DriverCard({ driver, index = 0 }: DriverCardProps) {
  return (
    <Link
      to={`/racers/${driver.id}`}
      className="group block"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="card-premium relative overflow-hidden">
        {/* Team Color Accent */}
        <div
          className="absolute top-0 left-0 w-1 h-full transition-all duration-500 group-hover:w-2"
          style={{ backgroundColor: driver.teamColor }}
        />
        
        {/* Driver Number Background */}
        <div 
          className="absolute -right-4 -bottom-6 font-racing text-[120px] font-black opacity-5 
                     transition-all duration-500 group-hover:opacity-10 group-hover:-right-2"
          style={{ color: driver.teamColor }}
        >
          {driver.number}
        </div>

        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                {driver.team}
              </p>
              <h3 className="font-racing text-xl font-bold text-foreground">
                {driver.firstName}
              </h3>
              <h2 className="font-racing text-2xl font-black text-foreground uppercase tracking-wide">
                {driver.lastName}
              </h2>
            </div>
            <div 
              className="flex items-center justify-center w-12 h-12 rounded-sm transform -skew-x-6
                         transition-all duration-300 group-hover:skew-x-0 group-hover:scale-110"
              style={{ backgroundColor: driver.teamColor }}
            >
              <span className="font-racing text-lg font-bold text-white transform skew-x-6 group-hover:skew-x-0">
                {driver.number}
              </span>
            </div>
          </div>

          {/* Country Flag */}
          <div className="flex items-center gap-2 mb-6">
            <Flag className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{driver.country}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Trophy className="w-3 h-3 text-primary" />
                <span className="font-racing text-lg font-bold">{driver.wins}</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase">Wins</p>
            </div>
            <div className="text-center border-x border-border/50">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Medal className="w-3 h-3 text-primary" />
                <span className="font-racing text-lg font-bold">{driver.podiums}</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase">Podiums</p>
            </div>
            <div className="text-center">
              <span className="font-racing text-lg font-bold">{driver.points}</span>
              <p className="text-xs text-muted-foreground uppercase">Points</p>
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ 
            background: `radial-gradient(circle at 50% 100%, ${driver.teamColor}15 0%, transparent 70%)` 
          }}
        />
      </div>
    </Link>
  );
}
