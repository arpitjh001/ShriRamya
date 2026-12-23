import React from 'react';
import { Sparkles } from 'lucide-react';

const LuxuryBadge = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 bg-card border border-accent/50 rounded-sm ${className}`}>
      <Sparkles className="h-3.5 w-3.5 text-secondary" />
      <span className="text-xs font-medium text-foreground tracking-wider">LUXURY</span>
    </div>
  );
};

export default LuxuryBadge;
