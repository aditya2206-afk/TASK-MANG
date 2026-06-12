import React from "react";

export default function InputField({
  label,
  type = "text",
  textarea = false,
  ...props
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label}
        </label>
      )}
      {textarea ? (
        <textarea
          className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          {...props}
        />
      ) : (
        <input
          className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          type={type}
          {...props}
        />
      )}
    </div>
  );
}
