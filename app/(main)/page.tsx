"use client";

import { useState } from "react";

import { jsonDataInterface } from "@/interfaces/jsonDataInterface";
import { JsonInput } from "@/app/(main)/_components/fields/JsonInput";
import { JsonOutput } from "@/app/(main)/_components/fields/JsonOutput";
import { Legend } from "@/app/(main)/_components/legends/Legend";
import { LegendItem } from "@/app/(main)/_components/legends/LegendItem";
import { JsonFieldWrapper } from "@/app/(main)/_components/fields/JsonFieldWrapper";
import { Protocol } from "@/app/(main)/_components/Protocol";

export default function Home() {
  const [jsonData, setJsonData] = useState<jsonDataInterface>({
    original: '',
    duplicate: '',
  });

  return (
    <>
      <Protocol>
        <Legend>
          <LegendItem
            name="key"
            color="blue"
          />
          <LegendItem
            name="string"
            color="green"
          />
          <LegendItem
            name="number"
            color="yellow"
          />
          <LegendItem
            name="array Index / (root)"
            color="red"
          />
        </Legend>
      </Protocol>
      <JsonFieldWrapper>
        <JsonInput
          data={ jsonData }
          setData={ setJsonData }
        />
        <JsonOutput
          data={ jsonData.duplicate }
        />
      </JsonFieldWrapper>
    </>
  );
}
