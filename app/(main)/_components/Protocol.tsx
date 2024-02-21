"use client";

import { FC, ReactNode } from "react";

type ProtocolProps = {
  children: ReactNode;
}

export const Protocol: FC<ProtocolProps> = ({ children }) => {
  return (
    <div>
      { children }
    </div>
  )
}
