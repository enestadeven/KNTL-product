import { StarIcon } from "./Icons";

export function Stars({
  rating = 5,
  className = "",
  starClassName = "h-3.5 w-3.5",
}: {
  rating?: number;
  className?: string;
  starClassName?: string;
}) {
  const rounded = Math.round(rating);
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-caramel ${className}`}
      aria-label={`${rating} dari 5 bintang`}
      role="img"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon
          key={index}
          className={`${starClassName} ${index < rounded ? "opacity-100" : "opacity-25"}`}
        />
      ))}
    </span>
  );
}
