"use client";

import { ChangeEvent, memo } from "react";

type Props = {
  onUpload: (base64: string) => void;
};

function UploadBox({ onUpload }: Props) {

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Max file size: 5MB");
      return;
    }

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpload(reader.result);
      }
    };
  };

  return (
    <div className="space-y-2">

      <label className="text-sm font-medium">
        Upload Image
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
      />

    </div>
  );
}

export default memo(UploadBox);
