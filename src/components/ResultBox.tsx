"use client";

import { memo } from "react";

type Props = {
  result: string | null;
};

function ResultBox({ result }: Props) {

  if (!result) return null;

  return (
    <section className="border-t pt-4 space-y-2">

      <h2 className="font-semibold text-lg">
        AI Response
      </h2>

      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
        {result}
      </p>

    </section>
  );
}

export default memo(ResultBox);
