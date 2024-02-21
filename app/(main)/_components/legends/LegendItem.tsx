"use client";

import { FC, useState } from "react";

type LegendItemProps = {
  name: string;
  color: string;
  checked: boolean;
  onChange: () => void;
}

export const LegendItem: FC<LegendItemProps> = ({
  name,
  color,
  checked,
  onChange,
}) => {

  return (
    <label
      className={`checkbox-label block relative pl-7 cursor-pointer select-none text-[.9rem] font-medium capitalize
              ${checked ? `text-${color}` : 'text-slate-400'} transition-all` }
    >
      { name }
      <input
        type="checkbox"
        checked={ checked }
        onChange={ onChange }
        className="checkbox-hidden"
      />
      <span
        className={ `absolute top-0 left-0 w-5 h-5 rounded-md
            ${checked ? `bg-${color}` : 'bg-gray'}` }
      ></span>
    </label>
  );
}
