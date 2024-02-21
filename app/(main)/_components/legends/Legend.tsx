"use client";

import { ReactNode } from "react";

export const Legend = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className="flex flex-wrap gap-6 w-full items-center justify-center mt-8 mb-4 lg:mt-14 lg:mb-8"
    >
      { children }
    </div>
  );
}
