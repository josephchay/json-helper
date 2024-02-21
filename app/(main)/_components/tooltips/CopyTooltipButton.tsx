import { FC, ReactNode, useState } from "react";

type CopyTooltipButtonProps = {
  icon: ReactNode;
  data: string;
  tipText?: string;
  resultText?: string;
}

export const CopyTooltipButton: FC<CopyTooltipButtonProps> = ({
  icon,
  data,
  tipText = "Copy to Clipboard",
  resultText = "Copied",
}) => {
  const [clicked, setClicked] = useState<boolean>(false);
  const [showTip, setShowTip] = useState<boolean>(false);
  const [tipTimeout, setTipTimeout] = useState<NodeJS.Timeout | null>(null);

  const [resultComplete, setResultComplete] = useState<boolean>(false);

  const handleMouseOver = () => {
    if (tipTimeout) {
      clearTimeout(tipTimeout);
    }

    setTipTimeout(setTimeout(() => setShowTip(true), 1000));
  }

  const handleMouseLeave = () => {
    if (tipTimeout) {
      clearTimeout(tipTimeout);
    }

    setShowTip(false);
  }

  const handleClick = () => {
    navigator.clipboard.writeText(data).then(() => {
      if (tipTimeout) {
        clearTimeout(tipTimeout);
      }

      setShowTip(false);
      setClicked(true);

      setTimeout(() => {
        setClicked(false);
        setResultComplete(true);
      }, 1000);

      setResultComplete(false);
    });
  }

  return (
    <div
      className="relative text-slate-400/60 bg-slate-300/30 rounded-md p-2 cursor-pointer outline-hoverable-light"
      onClick={ handleClick }
      onMouseOver={ handleMouseOver }
      onMouseLeave={ handleMouseLeave }
    >
      { icon }
      <div
        className={`absolute text-xs font-medium text-slate-400 text-nowrap ${
          showTip || clicked ? '-top-10 opacity-100' : 'top-0 opacity-0'
        } left-1/2 -translate-x-1/2 bg-slate-200/50 p-2 rounded-md transition-all select-none pointer-events-none`}
      >
        {
          clicked && !resultComplete ? resultText : tipText
        }
      </div>
    </div>
  )
}
