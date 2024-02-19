"use client";

import { ChangeEvent, Dispatch, FC, SetStateAction } from "react";
import { FaUpload } from "react-icons/fa";

type JsonFilePickerProps = {
  setData: Dispatch<SetStateAction<any>>;
};

export const JsonFilePicker: FC<JsonFilePickerProps> = ({ setData }) => {
  const parseAndDisplayJson = (jsonInputValue: string) => {
    try {
      const jsonObj = JSON.parse(jsonInputValue);
      setData(jsonObj);
    } catch (e) {
      setData(null);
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
  };

  return (
    <>
      <label
        htmlFor="fileInput"
        className="inline-block text-white bg-slate-500 px-4 py-2 rounded-md cursor-pointer"
      >
        <div
          className="flex items-center justify-center text-center"
        >
          <FaUpload className="mr-2 lg:hidden" />
          Upload a file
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
