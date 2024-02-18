"use client";

import { useState } from "react";

import { JsonInput } from "@/app/(main)/_components/fields/JsonInput";
import { ButtonsWrapper } from "@/app/(main)/_components/buttons/ButtonsWrapper";
import { JsonFilePicker } from "@/app/(main)/_components/buttons/JsonFilePicker";
import { JsonOutput } from "@/app/(main)/_components/JsonOutput";
import { Legend } from "@/app/(main)/_components/legends/Legend";
import { LegendItem } from "@/app/(main)/_components/legends/LegendItem";
import { ConvertButton } from "@/app/(main)/_components/buttons/ConvertButton";

export default function Home() {
  const [jsonData, setJsonData] = useState<any>(null);

  return (
    <>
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
          color="orange"
        />
      </Legend>
      <div
        className="flex flex-col p-6 items-center justify-center gap-4 lg:flex-row"
      >
        <JsonInput
          data={ jsonData }
        />
        <ButtonsWrapper>
          <ConvertButton
            setData={ setJsonData }
          />
          <JsonFilePicker
            setData={ setJsonData }
          />
        </ButtonsWrapper>
        <JsonOutput
          data={ jsonData }
        />
      </div>
    </>
  );
}
