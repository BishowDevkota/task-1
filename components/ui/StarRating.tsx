import { Star, StarHalf } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

export function StarRating({
  rating,
  size = "sm",
  showValue = false,
}: StarRatingProps) {
  const iconSize = size === "sm" ? 12 : size === "md" ? 14 : 18;

  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = rating >= i + 1;
    const half = !filled && rating >= i + 0.5;
    return { filled, half };
  });

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars.map(({ filled, half }, i) => (
          <span
            key={i}
            className={filled || half ? "star-filled" : "star-empty"}
          >
            {half ? (
              <StarHalf size={iconSize} fill="currentColor" />
            ) : (
              <Star
                size={iconSize}
                fill={filled ? "currentColor" : "none"}
                strokeWidth={filled ? 0 : 1.5}
              />
            )}
          </span>
        ))}
      </div>
      {showValue && (
        <span className="font-mono text-xs text-ink-500 ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
