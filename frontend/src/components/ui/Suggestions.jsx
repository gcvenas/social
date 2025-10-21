import React from "react";

export default function Suggestions() {
  return (
    <div className="bg-white p-4">
      <div className="flex items-center space-x-3 mt-6 mb-4">
        <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold">
          G
        </div>
        <div>
          <p className="font-semibold">Gabriel Venas</p>
          <p className="text-sm text-gray-500">@usuario</p>
        </div>
      </div>
    </div>
  );
}
