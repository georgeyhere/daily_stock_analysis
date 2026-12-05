import type React from 'react';
import { Globe2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { MarketReviewRegion } from '../../utils/marketReviewRegion';

type MarketReviewRegionSelectorProps = {
  value?: readonly MarketReviewRegion[];
  disabled?: boolean;
  onChange: (value: MarketReviewRegion[] | undefined) => void;
};

export const MarketReviewRegionSelector: React.FC<MarketReviewRegionSelectorProps> = ({
  disabled = false,
}) => (
  <div
    className={cn(
      'flex h-10 items-center gap-2 rounded-xl border border-subtle bg-surface/60 px-3 text-xs text-secondary-text',
      disabled && 'opacity-50',
    )}
    aria-label="Market review region: US Market"
  >
    <Globe2 className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
    <span className="truncate font-medium">US Market</span>
  </div>
);
