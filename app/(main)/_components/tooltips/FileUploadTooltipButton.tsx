"use client";

import { ChangeEvent, Dispatch, FC, ReactNode, SetStateAction, useState } from "react";

type JsonFilePickerProps = {
  icon: ReactNode;
  onClick: () => void;
  tipText: string;
  resultText: string;
  setData: Dispatch<SetStateAction<any>>;
};

export const FileUploadTooltipButton: FC<JsonFilePickerProps> = ({
  icon,
  onClick,
  tipText,
  resultText,
  setData,
 }) => {
  const [clicked, setClicked] = useState<boolean>(false);
  const [uploaded, setUploaded] = useState<boolean>(false);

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
    if (tipTimeout) {
      clearTimeout(tipTimeout);
    }

    setShowTip(false);

    if (uploaded) {
      setClicked(true);
      onClick();

      setTimeout(() => {
        setClicked(false);
        setResultComplete(true);
        setUploaded(false);
      }, 1000);

      setResultComplete(false);
    }
  }

  const parseAndDisplayJson = (jsonInputValue: string) => {
    try {
      const jsonObj = JSON.parse(jsonInputValue);
      setData(() => ({
        original: jsonObj,
        duplicate: jsonObj,
      }));
    } catch (e) {
      setData(() => ({
        original: '',
        duplicate: '',
      }));
    }

    const jsonInput = document.getElementById('jsonInput') as HTMLTextAreaElement;
    jsonInput.value = jsonInputValue;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target?.result;
      const jsonInputValue = content as string;
      parseAndDisplayJson(jsonInputValue);
    };

    reader.readAsText(file);

    setUploaded(true);
  };

  return (
    <>
      <label
        htmlFor="fileInput"
      >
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
      </label>
      <input
        id="fileInput"
        onChange={ handleFileChange }
        className="hidden"
        type="file"
        accept=".json, .txt"
      />
    </>
  );
}
