import {FC, ReactNode, useEffect, useState} from 'react';

import { JsonViewTree } from '../JsonViewTree';
import { selectedTreeNodesInterface } from "@/interfaces/selectedTreeNodesInterface";

type JsonViewProps = {
  data: string;
  setData: (data: any) => void;
  tooltips?: ReactNode;
  editable?: boolean;
  preview?: {
    enabled: boolean;
    options: {
      minified: boolean;
    };
  };
  indent: number;
  selectedNodeTypes: selectedTreeNodesInterface;
}

const JsonView: FC<JsonViewProps> = ({
  data,
  setData,
  tooltips = null,
  editable = false,
  preview = {
    enabled: false,
    options: {
      minified: false
    }
  },
  indent,
  selectedNodeTypes,
}) => {
  return (
    <>
      <div
        className="relative w-5/6 lg:w-[600px] h-[600px] rounded-lg bg-slate-100 border-slate-100 border-2 scale-hoverable"
      >
        <div
          className="custom-scroll text-[.9rem] w-full h-full p-4 bg-slate-100 border-slate-100 border-2 outline-none rounded-lg overflow-y-scroll"
        >
          {
            data === '' ? (
              <div
                className="text-red-500 font-medium"
              >
                No data or invalid JSON
              </div>
            ) : (
              <>
                <JsonViewTree
                  data={ data }
                  setData={ setData }
                  keyName="root"
                  valueName={ data }
                  isRoot={ true }
                  editable={ editable }
                  codify={ preview }
                  indent={ indent }
                  selectedNodeTypes={ selectedNodeTypes }
                  keyPath="root"
                />
                { tooltips }
              </>
            )
          }
        </div>
      </div>
    </>
  );
}

export { JsonView };
