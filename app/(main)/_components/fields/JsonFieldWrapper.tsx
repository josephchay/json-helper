"use client";

import { FC, ReactNode } from "react";

type JsonFieldWrapperProps = {
  children: ReactNode;
}

export const JsonFieldWrapper: FC<JsonFieldWrapperProps> = ({ children }) => {
  return (
    <div
      className="flex flex-col p-6 items-center justify-center gap-8 lg:flex-row"
    >
      { children }
    </div>
  )
}
