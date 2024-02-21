"use client";

import { FC, useRef, useState, MouseEvent } from 'react';
import { selectedTreeNodesInterface } from "@/interfaces/selectedTreeNodesInterface";
import { stringifyJSON } from "@/utils/json";

const getType = (value: any): string => {
  if (typeof value === 'string') return 'string';
  if (typeof value === 'number') return 'number';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object' && value !== null) return 'object';
  return 'unknown';
};

type JsonViewTreeProps = {
  data: any;
  keyName: string;
  isRoot?: boolean;
  parentType?: string;
  editable?: boolean;
  codify?: {
    enabled: boolean;
    options: {
      minified: boolean;
    };
  };
  indent: number;
  selectedNodeTypes: selectedTreeNodesInterface;
};

const JsonViewTree: FC<JsonViewTreeProps> = ({
  data,
  keyName,
  isRoot = false,
  parentType = null,
  editable = false,
  codify = {
    enabled: false,
    options: {
      minified: false
    }
  },
  indent,
  selectedNodeTypes,
}) => {
  const nodeRef = useRef<HTMLDivElement>(null)
  const nodeKeyRef = useRef<HTMLDivElement>(null);
  const nodeKeyArrowRef = useRef<HTMLSpanElement>(null);

  const [collapsed, setCollapsed] = useState<boolean>(false);

  const handleNodeToggle = (event: MouseEvent<HTMLDivElement>) => {
    if (nodeKeyRef.current && !nodeKeyRef.current.contains(event.target as Node)) {
      setCollapsed((prevCollapsed) => !prevCollapsed);
    }
  };

  const renderTree = (obj: any, key: string): JSX.Element => {
    const objType = getType(obj);
    const isParentArray = parentType === 'array';

    if (codify.enabled) {
      return (
        <pre>
          <code>
            { stringifyJSON(data, indent, codify.options.minified) }
          </code>
        </pre>
      )
    } else {
      if (typeof obj === 'object' && obj !== null) {
        const itemCount = Object.keys(obj).length;
        const isArray = getType(obj) === 'array';

        return (
          <div
            key={ key }
            className="w-fit"
          >
            <div
              ref={ nodeRef }
              className="flex hover:bg-gray-200 rounded-md px-2 cursor-pointer"
              onClick={ handleNodeToggle }
            >
              <div
                ref={ nodeKeyRef }
                className={`relative flex word-wrap-break word-break-all outline-gray-400 outline-offset-2 caret-gray-500 font-bold collapsible cursor-text
                      ${collapsed ? 'collapsed' : ''}
                      ${
                        !isRoot && !isParentArray
                          ? selectedNodeTypes.key
                            ? 'text-blue-500'
                            : 'text-gray-400/50'
                          : selectedNodeTypes.arrayIndexing
                            ? 'text-red-500'
                            : 'text-gray-400/50'
                      } transition-all`}
                contentEditable={ editable && !isRoot && !isParentArray }
              >
                <span
                  ref={ nodeKeyArrowRef }
                  className="arrow-indicator cursor-pointer"
                >
                  { collapsed ? '▶' : '▼' }
                </span>
                { key }
                <span
                  className="colon"
                >
                </span>
              </div>
              <div
                className={`text-gray-400/50 font-medium ml-4 tracking-widest
                      ${ selectedNodeTypes.itemCount ? 'text-gray-700' : 'text-gray-400/50'
                } transition-all`}
              >
                { isArray ? `[${itemCount}]` : `{${itemCount}}` }
              </div>
            </div>
            <div
              className={`${collapsed ? 'hidden' : 'block'} ${(Array.isArray(obj) ? 'array' : 'object')}`}
            >
              {
                Object.entries(obj).map(([childKey, childValue]) => (
                  <JsonViewTree
                    key={ childKey }
                    data={ childValue }
                    keyName={ childKey }
                    parentType={ isArray ? 'array' : 'object' }
                    editable={ editable }
                    codify={ codify }
                    indent={ indent }
                    selectedNodeTypes={ selectedNodeTypes }
                  />
                ))
              }
            </div>
          </div>
        );
      }
    else
      {
        return (
          <div
            key={ key }
            className="flex gap-2 items-start hover:bg-gray-200 rounded-md px-2"
          >
            <div
              contentEditable={ editable && !isParentArray }
              className={`relative flex word-wrap-break word-break-all word-wrap-break word-break-all outline-gray-400 outline-offset-2 caret-gray-500 text-blue-500 font-bold
                  ${
                    !isParentArray
                      ? selectedNodeTypes.key
                        ? 'text-blue-500'
                        : 'text-gray-400/50'
                      : selectedNodeTypes.arrayIndexing
                        ? 'text-red-500'
                        : 'text-gray-400/50'
                    } transition-all`}
            >
              { key }
              <span
                className="colon"
              >
              </span>
            </div>
            <div
              contentEditable={ editable }
              className={`${objType} font-bold word-wrap-break word-break-all outline-gray-400 outline-offset-2 caret-gray-500 ml-2
                  ${
                    objType === 'string'
                      ? selectedNodeTypes.string
                        ? 'text-green-500'
                        : 'text-gray-400/50'
                      : objType === 'number'
                        ? selectedNodeTypes.number
                          ? 'text-yellow-500'
                          : 'text-gray-400/50'
                      : 'text-gray-400/50'
                  } transition-all`}
            >
              { obj }
            </div>
          </div>
        );
      }
    }
  };

  return renderTree(data, keyName);
};

export { JsonViewTree };
