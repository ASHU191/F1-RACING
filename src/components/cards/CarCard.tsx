import { useState, useRef } from 'react';
import { Car } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Gauge, Zap, Weight, Flame } from 'lucide-react';

interface CarCardProps {
  car: Car;
  index?: number;
}

export function CarCard({ car, index = 0 }: CarCardProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group cursor-pointer perspective-1000"
      style={{ 
        animationDelay: `${index * 100}ms`,
        perspective: '1000px',
      }}
    >
      <div
        className="card-premium relative overflow-hidden transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Team Color Stripe */}
        <div
          className="absolute top-0 left-0 w-full h-24 opacity-20"
          style={{ 
            background: `linear-gradient(180deg, ${car.teamColor} 0%, transparent 100%)` 
          }}
        />

        {/* Model Name */}
        <div className="absolute top-4 right-4 font-racing text-xs uppercase tracking-widest text-muted-foreground">
          2024 SPEC
        </div>

        <div className="relative p-6">
          {/* Car Visual Placeholder */}
          <div 
            className="w-full h-40 mb-6 rounded-lg flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: `${car.teamColor}10` }}
          >
            {/* Stylized car silhouette */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                background: `linear-gradient(135deg, ${car.teamColor}30 0%, transparent 50%, ${car.teamColor}20 100%)`
              }}
            />
            <div className="relative">
              <span 
                className="font-racing text-6xl font-black opacity-20"
                style={{ color: car.teamColor }}
              >
                {car.model}
              </span>
            </div>
            {/* Speed lines */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-30">
              <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-transparent" />
              <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-transparent ml-4" />
              <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-transparent ml-8" />
            </div>
          </div>

          {/* Team & Model */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
              {car.team}
            </p>
            <h3 className="font-racing text-2xl font-bold text-foreground uppercase tracking-wide">
              {car.model}
            </h3>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-secondary/50 group-hover:bg-secondary transition-colors duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4" style={{ color: car.teamColor }} />
                <span className="text-xs text-muted-foreground uppercase">Engine</span>
              </div>
              <p className="font-medium text-sm truncate">{car.engine}</p>
            </div>
            
            <div className="p-3 rounded-lg bg-secondary/50 group-hover:bg-secondary transition-colors duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4" style={{ color: car.teamColor }} />
                <span className="text-xs text-muted-foreground uppercase">Power</span>
              </div>
              <p className="font-racing font-bold text-lg">{car.power}</p>
            </div>
            
            <div className="p-3 rounded-lg bg-secondary/50 group-hover:bg-secondary transition-colors duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="w-4 h-4" style={{ color: car.teamColor }} />
                <span className="text-xs text-muted-foreground uppercase">Top Speed</span>
              </div>
              <p className="font-racing font-bold text-lg">{car.topSpeed}</p>
            </div>
            
            <div className="p-3 rounded-lg bg-secondary/50 group-hover:bg-secondary transition-colors duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Weight className="w-4 h-4" style={{ color: car.teamColor }} />
                <span className="text-xs text-muted-foreground uppercase">Weight</span>
              </div>
              <p className="font-racing font-bold text-lg">{car.weight}</p>
            </div>
          </div>
        </div>

        {/* 3D Shine Effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `linear-gradient(${105 + rotation.y * 2}deg, transparent 40%, rgba(255,255,255,0.05) 50%, transparent 60%)`,
          }}
        />
      </div>
    </div>
  );
}
