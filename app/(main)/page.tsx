"use client";

import { useState } from "react";

import { jsonDataInterface } from "@/interfaces/jsonDataInterface";
import { JsonInput } from "@/app/(main)/_components/fields/JsonInput";
import { JsonOutput } from "@/app/(main)/_components/fields/JsonOutput";
import { Legend } from "@/app/(main)/_components/legends/Legend";
import { LegendItem } from "@/app/(main)/_components/legends/LegendItem";
import { JsonFieldWrapper } from "@/app/(main)/_components/fields/JsonFieldWrapper";
import { Protocol } from "@/app/(main)/_components/Protocol";
import { selectedTreeNodesInterface } from "@/interfaces/selectedTreeNodesInterface";
import { BreadcrumbWrapper } from "@/app/(main)/_components/breadcrumbs/BreadcrumbWrapper";

export default function Home() {
  const [jsonData, setJsonData] = useState<jsonDataInterface>({
    original: '',
    duplicate: '',
  });

  const [selectedNodeTypes, setSelectedNodeTypes] = useState<selectedTreeNodesInterface>({
    key: true,
    string: true,
    number: true,
    arrayIndexing: true,
    itemCount: true,
  });

  return (
    <>
      <Protocol>
        <Legend>
          <LegendItem
            name="key"
            color="blue"
            checked={ selectedNodeTypes.key }
            onChange={ () => setSelectedNodeTypes((prev) => ({ ...prev, key: !prev.key })) }
          />
          <LegendItem
            name="string"
            color="green"
            checked={ selectedNodeTypes.string }
            onChange={ () => setSelectedNodeTypes((prev) => ({ ...prev, string: !prev.string })) }
          />
          <LegendItem
            name="number"
            color="yellow"
            checked={ selectedNodeTypes.number }
            onChange={ () => setSelectedNodeTypes((prev) => ({ ...prev, number: !prev.number })) }
          />
          <LegendItem
            name="array Index / (root)"
            color="red"
            checked={ selectedNodeTypes.arrayIndexing }
            onChange={ () => setSelectedNodeTypes((prev) => ({ ...prev, arrayIndexing: !prev.arrayIndexing })) }
          />
          <LegendItem
            name="Item Count"
            color="dark-gray"
            checked={ selectedNodeTypes.itemCount }
            onChange={ () => setSelectedNodeTypes((prev) => ({ ...prev, itemCount: !prev.itemCount })) }
          />
        </Legend>
        <BreadcrumbWrapper>
          <h1>JSON Helper</h1>
        </BreadcrumbWrapper>
      </Protocol>
      <JsonFieldWrapper>
        <JsonInput
          data={ jsonData }
          setData={ setJsonData }
        />
        <JsonOutput
          data={ jsonData.duplicate }
          setData={ setJsonData }
          selectedNodeTypes={ selectedNodeTypes }
        />
      </JsonFieldWrapper>
    </>
  );
}
