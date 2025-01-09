"use client";

import { FC, useRef, useState, MouseEvent, FormEvent } from 'react';
import { FaMinus, FaPlus } from "react-icons/fa";

import { stringifyJSON } from "@/utils/json";
import { now } from "@/utils/dates";
import { selectedTreeNodesInterface } from "@/interfaces/selectedTreeNodesInterface";

const getType = (value: any): string => {
  if (typeof value === 'string') return 'string';
  if (typeof value === 'number') return 'number';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object' && value !== null) return 'object';
  return 'unknown';
};

type JsonViewTreeProps = {
  data: any;  // the duplicated original data acting as the template.
  setData: (data: any) => void;
  keyName: string;
  valueName: any;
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
  keyPath: string;
};

const JsonViewTree: FC<JsonViewTreeProps> = ({
  data,
  setData,
  keyName,
  valueName,  // value name is object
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
  keyPath,
}) => {
  const nodeRef = useRef<HTMLDivElement>(null)
  const nodeKeyRef = useRef<HTMLDivElement>(null);
  const nodeKeyArrowRef = useRef<HTMLSpanElement>(null);
  const nodeValueRef = useRef<HTMLDivElement>(null);

  const [collapsed, setCollapsed] = useState<boolean>(false);

  const [objType, setObjType] = useState<object | string | number>(getType(valueName));

  const handleNodeToggle = (event: MouseEvent<HTMLDivElement>) => {
    if (nodeKeyRef.current && !nodeKeyRef.current.contains(event.target as Node)) {
      setCollapsed((prevCollapsed) => !prevCollapsed);
    }
  };

  const handleKeyChange = (event: FormEvent<HTMLDivElement>) => {
    updateDataKey(keyPath, event.currentTarget.textContent || '' );
  };

  const handleValueChange = (event: FormEvent<HTMLDivElement>, datatype: string | number) => {
    // check whether if value is number or string
    const inputValue = event.currentTarget.textContent || '';
    const isNumberInput = !isNaN(Number(inputValue));
    const value = isNumberInput ? Number(inputValue) : inputValue;

    updateDataValue(keyPath, value);
    setObjType(isNumberInput ? 'number' : 'string');
  };

  const updateDataKey = (keyPath: string, newKeyName: string | number) => {
    /* TODO: currently functions by deleting the old property and creating a new one,
           which results in the loss of key order. */
    // const keys = keyPath.split('.');
    // let currentObj = data;
    //
    // for (let i = 0; i < keys.length - 1; i++) {
    //   const key = keys[i];
    //
    //   if (currentObj[key] === undefined) {
    //     // console.error(`Invalid key path: ${path}. Key "${key}" not found.`);
    //     return data;
    //   }
    //
    //   currentObj = currentObj[key];
    // }
    //
    // const lastKey = keys[keys.length - 1];
    //
    // currentObj[newKeyName] = currentObj[lastKey];
    // delete currentObj[lastKey];
  };

  const updateDataValue = (keyPath: string, value: string | number) => {
    const keys = keyPath.split('.');

    let currentObj = data;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];

      if (currentObj[key] === undefined) {
        // console.error(`Invalid key path: ${keyPath}. Key "${key}" not found.`);
        return data;
      }

      currentObj = currentObj[key];
    }

    const lastKey = keys[keys.length - 1];
    currentObj[lastKey] = value;
  };

  const addItem = (event: any, isArray: boolean) => {
    const value = event.currentTarget.textContent || '';
    const keys = keyPath.split('.');

    let currentObj = data;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];

      if (currentObj[key] === undefined) {
        // console.error(`Invalid key path: ${path}. Key "${key}" not found.`);
        return data;
      }

      currentObj = currentObj[key];
    }

    const lastKey = keys[keys.length - 1];

    if (currentObj[lastKey] !== undefined) {
      if (isArray) {
        currentObj[lastKey].push(value);
      } else {
        currentObj[lastKey][`property_${now()}`] = value;
      }
    }

    setData((prevData: any) => ({
      ...prevData,
      duplicate: data
    }));
  }

  const minusItem = (event: any) => {
    const keys = keyPath.split('.');

    let currentObj = data;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];

      if (currentObj[key] === undefined) {
        // console.error(`Invalid key path: ${path}. Key "${key}" not found.`);
        return data;
      }

      currentObj = currentObj[key];
    }

    const lastKey = keys[keys.length - 1];

    if (currentObj[lastKey] !== undefined) {
      delete currentObj[lastKey]
    }

    setData((prevData: any) => ({
      ...prevData,
      duplicate: data
    }));
  }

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
    if (typeof valueName === 'object' && valueName !== null) {
      const itemCount = Object.keys(valueName).length;
      const isArray = getType(valueName) === 'array';

      return (
        <div
          key={ keyName }
          className="w-fit my-1"
        >
          <div
            className="flex items-center group/node-row"
          >
            <div
              ref={ nodeRef }
              className="flex group/node hover:bg-gray-200 rounded-md px-2 cursor-pointer"
              onClick={ handleNodeToggle }
            >
              <span
                ref={ nodeKeyArrowRef }
                className="text-gray-400/50 group-hover/node:text-gray-500 transition-all"
              >
                { collapsed ? '▶' : '▼' }
              </span>
              <div
                ref={ nodeKeyRef }
                contentEditable={ editable && !isRoot && !isParentArray }
                suppressContentEditableWarning={ true }
                onInput={ (event) => handleKeyChange(event) }
                className={`relative flex word-wrap-break word-break-all outline-gray-400 outline-offset-2 caret-gray-500 ml-1 font-bold collapsible cursor-text
                          empty:before:content-['(empty)'] empty:before:text-gray-400/50
                          ${collapsed ? 'collapsed' : ''}
                          ${
                            !isRoot && !isParentArray
                              ? selectedNodeTypes.key
                                ? 'text-blue-500'
                                : 'text-gray-400/50'
                              : selectedNodeTypes.arrayIndexing
                                ? 'text-red-500'
                                : 'text-gray-400/50'
                          } transition-all cursor-text`}
              >
                { keyName }
                <span
                  className="colon"
                >
                </span>
              </div>
              <div
                className={ `flex gap-2 items-center justify-center text-gray-400/50 font-medium ml-4 tracking-widest
                          ${ selectedNodeTypes.itemCount
                              ? 'text-gray-700'
                              : 'text-gray-400/50'
                          } transition-all` }
              >
                <p>
                  { isArray ? `[${itemCount}]` : `{${itemCount}}` }
                </p>
              </div>
            </div>
            <div
              className="group-hover/node-row:flex hidden gap-2 ml-1"
            >
              <div
                className="flex h-[20px] w-[20px] items-center justify-center text-sm rounded-md bg-gray-300 text-gray-600 cursor-pointer"
                onClick={ (event) => addItem(event, isArray) }
              >
                <FaPlus
                  size={ 8 }
                />
              </div>
              <div
                className="flex h-[20px] w-[20px] items-center justify-center text-sm rounded-md bg-gray-300 text-gray-600 cursor-pointer"
                onClick={ (event) => minusItem(event) }
              >
                <FaMinus
                  size={ 8 }
                />
              </div>
            </div>
          </div>
          <div
            className={`${collapsed ? 'hidden' : 'block'} ${(Array.isArray(valueName) ? 'array' : 'object')}`}
          >
            {
              Object.entries(valueName).map(([childKey, childValue]) => (
                <JsonViewTree
                  key={ childKey }
                  data={ data }
                  setData={ setData }
                  keyName={ childKey }
                  valueName={ childValue }
                  parentType={ isArray ? 'array' : 'object' }
                  editable={ editable }
                  codify={ codify }
                  indent={ indent }
                  selectedNodeTypes={ selectedNodeTypes }
                  keyPath={ `${isRoot ? '' : `${keyPath}.`}${childKey}` }
                />
              ))
            }
          </div>
        </div>
      );
    } else {
      return (
        <div
          key={ keyName }
          className="flex items-center group/property-row my-1"
        >
          <div
            className="flex hover:bg-gray-200 rounded-md px-2 gap-2"
          >
            <div
              ref={ nodeKeyRef }
              contentEditable={ editable && !isParentArray }
              suppressContentEditableWarning={ true }
              onInput={ (event) => handleKeyChange(event) }
              className={ `relative flex word-wrap-break word-break-all word-wrap-break word-break-all text-nowrap outline-gray-400 outline-offset-2 caret-gray-500 text-blue-500 font-bold
                empty:before:content-['(empty)'] empty:before:text-gray-400/50
                ${
                !isParentArray
                  ? selectedNodeTypes.key
                    ? 'text-blue-500'
                    : 'text-gray-400/50'
                  : selectedNodeTypes.arrayIndexing
                    ? 'text-red-500'
                    : 'text-gray-400/50'
              } transition-all cursor-text` }
            >
              { keyName }
              <span
                className="colon"
              >
              </span>
            </div>
            <div
              ref={ nodeValueRef }
              contentEditable={ editable }
              suppressContentEditableWarning={ true }
              onInput={ (event) => handleValueChange(event, getType(valueName)) }
              className={ `${objType} font-bold word-wrap-break word-break-all outline-gray-400 outline-offset-2 caret-gray-500 ml-2
                empty:before:content-['(empty)'] empty:before:text-gray-400/50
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
              } transition-all cursor-text` }
            >
              { valueName }
            </div>
          </div>
          <div
            className="group-hover/property-row:flex hidden gap-2 ml-1"
          >
            <div
              className="flex h-[20px] w-[20px] items-center justify-center text-sm rounded-md bg-gray-300 text-gray-600 cursor-pointer"
              onClick={ (event) => minusItem(event) }
            >
              <FaMinus
                size={ 8 }
              />
            </div>
          </div>
        </div>
      );
    }
  }
};

export { JsonViewTree };
