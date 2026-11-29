import { useState } from "react";
import { linkFormats, type LinkFormat } from "../utils/linkFormat";

const STORAGE_KEY = "link_format";

export function useLinkFormat() {
  const [format, setFormat] = useState<LinkFormat>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return linkFormats.find((item) => item.id === saved)?.id ?? "direct";
    } catch {
      return "direct";
    }
  });

  const change = (next: LinkFormat) => {
    setFormat(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  };

  return [format, change] as const;
}
