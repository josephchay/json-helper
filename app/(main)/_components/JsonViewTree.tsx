"use client";

import { FC, useRef, useState, MouseEvent } from 'react';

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
}) => {
  const nodeRef = useRef<HTMLDivElement>(null)
  const nodeKeyRef = useRef<HTMLDivElement>(null);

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
            { codify.options.minified ? JSON.stringify(data) : JSON.stringify(data, null, indent) }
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
                className={`flex outline-gray-400 outline-offset-2 caret-gray-500 font-bold collapsible cursor-text
                      ${collapsed ? 'collapsed' : ''}
                      ${!isRoot && !isParentArray ? 'text-blue-500' : 'text-red-500'} `}
                contentEditable={ editable && !isRoot && !isParentArray }
              >
                <span>

                </span>
                { key }
                <div
                  contentEditable={ false }
                >
                  :
                </div>
              </div>
              <div
                className="text-gray-400/50 font-medium ml-2 tracking-widest"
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
              contentEditable={ editable }
              className="flex outline-gray-400 outline-offset-2 caret-gray-500 text-blue-500 font-bold"
            >
              { key }
              <div
                contentEditable={ false }
              >
                :
              </div>
            </div>
            <div
              contentEditable={ editable }
              className={`${objType} outline-gray-400 outline-offset-2 caret-gray-500`}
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
