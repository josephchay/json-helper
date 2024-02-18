import React from 'react';
import { buildTree } from "@/utils/tree";

export const ConvertButton = () => {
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

  const handleClick = () => {
    parseAndDisplayJson();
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

export default ConvertButton;
