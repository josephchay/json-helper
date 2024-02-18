import { FC } from 'react';
import { JsonViewTree } from "@/app/(main)/_components/JsonViewTree";

type JsonOutputProps = {
  data: any;
}

const JsonOutput: FC<JsonOutputProps> = ({ data }) => {
  return (
    <div
      id="jsonOutput"
      className="custom-scroll w-5/6 lg:w-[600px] h-[600px] p-4 bg-slate-100 border-gray-600 outline-none rounded-lg resize-none overflow-scroll"
    >
      {
        data === '' ? (
          <div
            className="text-gray-500"
          >
            No data
          </div>
        ) : data !== null ? (
          <JsonViewTree
            data={ data }
            keyName="root"
          />
        ) : (
          <div
            className="text-red-500"
          >
            Invalid JSON or no data
          </div>
        )
      }
    </div>
  );
}

export { JsonOutput };
