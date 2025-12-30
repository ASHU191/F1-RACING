import { Link } from 'react-router-dom';
import { Team } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Trophy, Users, Cpu } from 'lucide-react';

interface TeamCardProps {
  team: Team;
  index?: number;
}

export function TeamCard({ team, index = 0 }: TeamCardProps) {
  return (
    <Link
      to={`/teams/${team.id}`}
      className="group block"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="card-premium relative overflow-hidden h-full">
        {/* Team Color Gradient Top Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 transition-all duration-500 group-hover:h-2"
          style={{ 
            background: `linear-gradient(90deg, ${team.color} 0%, ${team.colorSecondary} 100%)` 
          }}
        />

        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 80% 20%, ${team.color} 0%, transparent 50%)`
          }}
        />

        <div className="relative p-6">
          {/* Team Logo Placeholder */}
          <div 
            className="w-16 h-16 rounded-lg mb-4 flex items-center justify-center
                       transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg"
            style={{ 
              backgroundColor: team.color,
              boxShadow: `0 0 0 0 ${team.color}40`
            }}
          >
            <span className="font-racing text-2xl font-bold text-white">
              {team.name.charAt(0)}
            </span>
          </div>

          {/* Team Info */}
          <div className="mb-4">
            <h3 className="font-racing text-xl font-bold text-foreground mb-1 uppercase tracking-wide">
              {team.name}
            </h3>
            <p className="text-sm text-muted-foreground">{team.fullName}</p>
          </div>

          {/* Drivers */}
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {team.drivers.join(' • ')}
            </span>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-4 h-4" style={{ color: team.color }} />
                <span className="font-racing text-2xl font-bold">{team.championships}</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Championships
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Cpu className="w-4 h-4" style={{ color: team.color }} />
                <span className="font-racing text-sm font-medium">{team.powerUnit}</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Power Unit
              </p>
            </div>
          </div>

          {/* Principal */}
          <div className="mt-4 pt-4 border-t border-border/50">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Team Principal
            </p>
            <p className="text-sm font-medium">{team.principal}</p>
          </div>
        </div>

        {/* Hover Arrow */}
        <div className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-secondary
                        flex items-center justify-center opacity-0 group-hover:opacity-100
                        translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
