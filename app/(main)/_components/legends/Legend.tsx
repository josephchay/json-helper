"use client";

import { ReactNode } from "react";

export const Legend = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className="flex gap-6 w-full items-center justify-center mt-8 mb-6"
    >
      { children }
    </div>
  );
}
