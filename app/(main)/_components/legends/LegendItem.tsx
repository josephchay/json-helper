"use client";

type LegendItemProps = {
  name: string;
  color: string;
}

export const LegendItem = ({
  name,
  color,
}: LegendItemProps) => {
  return (
    <div
      className="flex items-center justify-center gap-2"
    >
      <div
        className={ `bg-${ color }-500 w-5 h-5 rounded-sm` }
      >
      </div>
      <p
        className="text-xs font-medium text-gray-600 capitalize"
      >
        { name }
      </p>
    </div>
  );
}
