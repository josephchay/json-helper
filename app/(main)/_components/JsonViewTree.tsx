"use client";

import { FC, useState } from 'react';

type JsonViewTreeProps = {
  data: any;
  keyName: string;
};

const getType = (value: any): string => {
  if (typeof value === 'string') return 'text-green-500 font-bold';
  if (typeof value === 'number') return 'text-orange-500 font-bold';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object' && value !== null) return 'object';
  return 'unknown';
};

const JsonViewTree: FC<JsonViewTreeProps> = ({ data, keyName }) => {
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const handleToggle = (): void => {
    setCollapsed((prevCollapsed) => !prevCollapsed);
  };

  const renderTree = (obj: any, key: string): JSX.Element => {
    if (typeof obj === 'object' && obj !== null) {
      const itemCount = Object.keys(obj).length;

      return (
        <div
          key={ key }
        >
          <div
            className="hover:bg-gray-200 rounded-md px-2 cursor-pointer"
            onClick={ handleToggle }
          >
            <span
              className={ `text-blue-500 font-bold collapsible ${collapsed ? 'collapsed' : ''}` }
            >
            { key }:
          </span>
            <span
              className="text-gray-600 font-medium ml-2 tracking-widest"
            >
            { getType(obj) === 'array' ? `[${ itemCount }]` : `{${ itemCount }}` }
          </span>
          </div>
          <div
            className={ `${collapsed ? 'hidden' : 'block' } ${(Array.isArray(obj) ? 'array' : 'object')}`}
          >
            {
              Object.entries(obj).map(([childKey, childValue]) => (
                <JsonViewTree
                  key={ childKey }
                  data={ childValue }
                  keyName={ childKey }
                />
              ))
            }
          </div>
        </div>
      );
    } else {
      return (
        <div
          key={ key }
          className="flex gap-2 items-start hover:bg-gray-200 rounded-md px-2"
        >
          <span
            className="text-blue-500 font-bold"
          >
            { key }:
          </span>
          <span
            className={ getType(obj) }
          >
            { obj }
          </span>
        </div>
      );
    }
  };

  return renderTree(data, keyName);
};

export { JsonViewTree };
