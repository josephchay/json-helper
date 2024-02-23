"use client";

import { FC, useEffect, useRef, useState } from "react";
import { FaLock, FaLockOpen, FaCopy, FaEdit, FaEye, FaUpload, FaSyncAlt } from "react-icons/fa";

import { LOAD_SAMPLE_DATA, SAMPLE_DATA_PATH } from "@/constants/locals";
import { jsonDataInterface } from "@/interfaces/jsonDataInterface";
import { TooltipButton } from "@/app/(main)/_components/tooltips/TooltipButton";
import { TooltipWrapper } from "@/app/(main)/_components/tooltips/TooltipWrapper";
import { FileUploadTooltipButton } from "@/app/(main)/_components/tooltips/FileUploadTooltipButton";
import { CopyTooltipButton } from "@/app/(main)/_components/tooltips/CopyTooltipButton";

type JsonInputProps = {
  data: jsonDataInterface;
  setData: (data: any) => void;
}

export const JsonInput: FC<JsonInputProps> = ({
  data,
  setData,
}) => {
  const ref = useRef<HTMLTextAreaElement>(null);

  const [invalidInput, setInvalidInput] = useState<boolean>(false);

  const [editable, setEditable] = useState<boolean>(true);
  const [locked, setLocked] = useState<boolean>(false);

  const updateData = () => {
    try {
      const parsed = JSON.parse(ref.current?.value as string);
      setData(() => ({
        original: parsed,
        duplicate: parsed,
      }));
      setInvalidInput(false);
    } catch (e) {
      setData(() => ({
        original: '',
        duplicate: '',
      }));
      setInvalidInput(true);
    }
  }

  const handleChange = () => {
    updateData();
  }

  const resetButtons = () => {
    setInvalidInput(false);
    setEditable(true);
    setLocked(false);
  }

  useEffect(() => {
    if (invalidInput) {
      setTimeout(() => {
        setInvalidInput(false);
      }, 1000)
    }
  }, [invalidInput]);

  const toggleView = () => {
    setEditable((prev) => !prev);
  }

  const toggleLock = () => {
    setLocked((prev) => !prev);
  }

  return (
    <div
      className={`relative w-5/6 lg:w-[600px] h-[600px] rounded-lg bg-slate-100 border-slate-100 border-2 scale-hoverable
                ${invalidInput ? 'input-error' : ''} `}
    >
      <textarea
        ref={ ref }
        id="jsonInput"
        readOnly={ !editable }
        onChange={ handleChange }
        placeholder="Enter your JSON content here"
        className={`custom-scroll text-[.9rem] w-full h-full p-4 bg-slate-100 border-slate-100 border-2 outline-focusable-slate-200 rounded-lg resize-none
          ${!editable ? 'cursor-not-allowed text-gray-400' : 'cursor-text text-gray-900'}
          ${locked ? 'h-full overflow-hidden' : ''}`}
      />
      <TooltipWrapper>
        {
          data.original !== '' ? (
            <>
              <CopyTooltipButton
                icon={ <FaCopy /> }
                data={ ref.current?.value as string }
              />
              <TooltipButton
                icon={ <FaSyncAlt /> }
                onClick={ updateData }
                tipText="Force Reparse"
                resultText="Reparsed"
              />
              <TooltipButton
                icon={ editable ? <FaEye /> : <FaEdit /> }
                onClick={ toggleView }
                tipText={ editable ? "Safe View" : "Edit" }
                resultText={ editable ? "Editable" : "Viewing" }
              />
              <TooltipButton
                icon={ locked ? <FaLockOpen /> : <FaLock /> }
                onClick={ toggleLock }
                tipText={ locked ? "Unlock View" : "Lock View" }
                resultText={ locked ? "Locked" : "Unlocked" }
              />
            </>
          ) : null
        }
        <FileUploadTooltipButton
          icon={ <FaUpload /> }
          onClick={ resetButtons }
          tipText="Upload file"
          resultText="Uploaded"
          setData={ setData }
          loadSample={ LOAD_SAMPLE_DATA }
          sampleFilePath={ SAMPLE_DATA_PATH }
        />
      </TooltipWrapper>
    </div>
  );
}
