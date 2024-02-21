import { FC, ReactNode } from "react";

type TooltipWrapperProps = {
  children: ReactNode;
}

export const TooltipWrapper: FC<TooltipWrapperProps> = ({ children }) => {
  return (
    <div
      className="absolute top-4 right-4 flex gap-2"
    >
      { children }
    </div>
  );
}
