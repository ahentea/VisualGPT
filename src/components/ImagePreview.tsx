/* eslint-disable @next/next/no-img-element */
"use client";

import { memo } from "react";

type Props = {
  image: string | null;
};

function ImagePreview({ image }: Props) {

  return (
    <div className="border-2 border-dashed rounded-xl p-4 flex items-center justify-center min-h-[200px]">

      {image ? (
        <img
          src={image}
          alt="Preview"
          className="max-h-64 rounded-lg object-contain"
        />
      ) : (
        <p className="text-gray-400 text-sm text-center">
          No image selected
        </p>
      )}

    </div>
  );
}

export default memo(ImagePreview);
