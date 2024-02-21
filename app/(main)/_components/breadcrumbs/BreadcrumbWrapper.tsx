"use client";

import { FC, ReactNode } from "react";

type BreadcrumbWrapperProps = {
  children: ReactNode;
}

export const BreadcrumbWrapper: FC<BreadcrumbWrapperProps> = ({ children }) => {
  return (
    <div>
      { children }
    </div>
  )
}
