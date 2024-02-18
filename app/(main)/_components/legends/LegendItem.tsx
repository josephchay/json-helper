"use client";

import { FC } from "react";

type LegendItemProps = {
  name: string;
  color: string;
}

export const LegendItem: FC<LegendItemProps> = ({
  name,
  color,
}) => {
  return (
    <div
      className="flex items-center justify-center gap-2"
    >
      <div
        className={ `bg-${ color } w-5 h-5 rounded-md` }
      >
      </div>
      <p
        className="text-md font-medium text-gray-600 capitalize"
      >
        { name }
      </p>
    </div>
  );
}
