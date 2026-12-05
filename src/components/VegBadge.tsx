import type { DietaryType } from '../types';

interface VegBadgeProps {
  type: DietaryType;
  showLabel?: boolean;
}

export function VegBadge({ type, showLabel = false }: VegBadgeProps) {
  const isVeg = type === 'veg';
  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-[1.5px] bg-[#FFF6E9] ${
          isVeg ? 'border-[#526B42]' : 'border-[#A8492D]'
        }`}
      >
        {isVeg ? (
          <span className="h-2 w-2 rounded-full bg-[#526B42]" />
        ) : (
          <span className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-[#A8492D]" />
        )}
      </span>
      {showLabel && (
        <span
          className={`text-xs font-semibold tracking-wide uppercase ${
            isVeg ? 'text-[#526B42]' : 'text-[#A8492D]'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
