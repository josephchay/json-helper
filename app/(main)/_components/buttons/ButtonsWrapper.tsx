"use client";

import { ReactNode } from "react";

export const ButtonsWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className="flex flex-col gap-4 w-4/5 lg:w-auto"
    >
      { children }
    </div>
  );
}
