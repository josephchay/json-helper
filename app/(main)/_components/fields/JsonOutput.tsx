"use client";

import { FC , useState } from 'react';
import { FaBookOpen, FaCode, FaCopy, FaFileDownload, FaIndent, FaLess } from "react-icons/fa";

import { formattedDateNow } from "@/utils/dates";
import { stringifyJSON } from "@/utils/json";
import { TooltipButton } from "@/app/(main)/_components/tooltips/TooltipButton";
import { JsonView } from "@/app/(main)/_components/fields/JsonView";
import { TooltipWrapper } from "@/app/(main)/_components/tooltips/TooltipWrapper";
import { CopyTooltipButton } from "@/app/(main)/_components/tooltips/CopyTooltipButton";
import { selectedTreeNodesInterface } from "@/interfaces/selectedTreeNodesInterface";

const indents = [1, 2, 3, 4, 5, 6, 8, 10];

type JsonOutputProps = {
  data: string;
  setData: (data: any) => void;
  selectedNodeTypes: selectedTreeNodesInterface;
}

const JsonOutput: FC<JsonOutputProps> = ({
  data,
  setData,
  selectedNodeTypes,
}) => {
  const [previewing, setPreviewing] = useState<boolean>(false);
  const [indentIndex, setIndentIndex] = useState<number>(1);
  const [minified, setMinified] = useState<boolean>(false);

  const previewCode = () => {
    setPreviewing((prev) => !prev);
  }

  const updateIndent = () => {
    setIndentIndex((prevIndex) => (prevIndex + 1) % indents.length);
  }

  const minify = () => {
    setMinified((prev) => !prev);
  }

  const downloadJSON = () => {
    if (data !== null) {
      const jsonString = minified ? JSON.stringify(data) : JSON.stringify(data, null, indents[indentIndex]);
      const blob = new Blob([jsonString], { type: 'application/json' });

      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `JsonHelper-${formattedDateNow()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <JsonView
      data={ data }
      setData={ setData }
      tooltips={
        <TooltipWrapper>
          {
            previewing ?
            <>
              <CopyTooltipButton
                icon={ <FaCopy /> }
                data={ stringifyJSON(data, indents[indentIndex], minified) }
              />
              {
                !minified ?
                <TooltipButton
                  icon={ <FaIndent /> }
                  onClick={ updateIndent }
                  tipText={ `Indent to ${indents[indentIndex + 1]} tab space` }
                  resultText={ `${indents[indentIndex]} tab space` }
                /> : null
              }
              <TooltipButton
                icon={ <FaLess /> }
                onClick={ minify }
                tipText={ minified ? "Unminify" : "Minify" }
                resultText={ minified ? "Minified" : "Unminified" }
              />
            </> : null
          }
          <TooltipButton
            icon={ previewing ? <FaBookOpen /> : <FaCode /> }
            onClick={ previewCode }
            tipText={ previewing ? "Read Tree" : "Preview Code" }
            resultText={ previewing ? "Previewing Code" : "Reading Tree"}
          />
          <TooltipButton
            icon={ <FaFileDownload /> }
            onClick={ downloadJSON }
            tipText="Download JSON"
            resultText="Downloaded"
          />
        </TooltipWrapper>
      }
      editable={ true }
      preview={{
        enabled: previewing,
        options: {
          minified,
        },
      }}
      indent={ indents[indentIndex] }
      selectedNodeTypes={ selectedNodeTypes }
    />
  );
}

export { JsonOutput };
