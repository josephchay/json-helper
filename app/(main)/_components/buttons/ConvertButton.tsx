import React, { FC } from 'react';

type ConvertButtonProps = {
  setData: (data: any) => void;
};

export const ConvertButton: FC<ConvertButtonProps> = ({ setData }) => {
  const jsonInput = document.getElementById('jsonInput') as HTMLTextAreaElement;

  const handleClick = () => {
    try {
      const parsed = JSON.parse(jsonInput.value);
      setData(parsed);
    } catch (e) {
      setData(null);
    }
  };

  return (
    <button
      className="bg-slate-500 text-white px-4 py-2 rounded-md cursor-pointer border-none"
      onClick={ handleClick }
    >
      Parse JSON
    </button>
  );
};
