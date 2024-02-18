"use client";

import { ChangeEvent } from "react";
import { FaUpload } from "react-icons/fa";

import { buildTree } from "@/utils/tree";

export const JsonFilePicker = () => {
  function parseAndDisplayJson() {
    const jsonInput = document.getElementById('jsonInput') as HTMLTextAreaElement;
    const jsonInputValue = jsonInput.value;

    const jsonViewer = document.getElementById('jsonOutput') as HTMLElement;

    try {
      const jsonObj = JSON.parse(jsonInputValue);
      jsonViewer.innerHTML = '';
      buildTree(jsonObj, jsonViewer, 'root');
    } catch (e) {
      jsonViewer.innerHTML = '<p class="text-red-500">Invalid JSON or empty field</p>';
    }
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    let reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target.result;
      const jsonInput = document.getElementById('jsonInput') as HTMLTextAreaElement;
      jsonInput.value = content as string;
      parseAndDisplayJson();
    };

    reader.readAsText(file);
  }

  return (
    <>
      <label
        htmlFor="fileInput"
        className="inline-block text-white bg-slate-500 px-4 py-2 rounded-md cursor-pointer"
      >
        <div
          className="flex items-center justify-center text-center"
        >
          <FaUpload className="hidden mr-2 lg:inline-block" />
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
