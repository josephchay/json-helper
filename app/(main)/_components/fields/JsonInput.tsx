"use client";

export const JsonInput = () => {
  return (
    <>
      <textarea
        id="jsonInput"
        placeholder="Enter your JSON content here"
        className="custom-scroll w-5/6 lg:w-[600px] h-[600px] p-4 bg-slate-100 border-gray-600 outline-none rounded-lg resize-none"
      />
    </>
  );
}
