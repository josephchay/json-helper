"use client";

import { FC, ReactNode } from "react";

type ProtocolProps = {
  children: ReactNode;
}

export const Protocol: FC<ProtocolProps> = ({ children }) => {
  return (
    <div
      className="flex flex-col items-center justify-center"
    >
      { children }
    </div>
  )
}
