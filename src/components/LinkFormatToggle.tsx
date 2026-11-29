import { linkFormats, type LinkFormat } from "../utils/linkFormat";

interface Props {
  value: LinkFormat;
  onChange: (format: LinkFormat) => void;
}

export function LinkFormatToggle({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-gray-500 dark:text-gray-400">Copy as</span>
      <div role="group" aria-label="Link format" className="inline-flex rounded-md border border-gray-200 dark:border-gray-600 overflow-hidden">
        {linkFormats.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={value === item.id}
            onClick={() => onChange(item.id)}
            className={`px-3 py-1.5 text-sm ${value === item.id ? "bg-indigo-600 text-white" : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
