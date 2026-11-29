export type LinkFormat = "direct" | "viewer" | "bbcode";

export const linkFormats: { id: LinkFormat; label: string }[] = [
  { id: "direct", label: "Direct" },
  { id: "viewer", label: "Viewer" },
  { id: "bbcode", label: "BBCode" },
];

export function formatLink(format: LinkFormat, url: string, fileType = "", name = "file") {
  const viewer = `${url}?a=view`;
  if (format === "direct") return url;
  if (format === "viewer") return viewer;
  // [img] cannot show a video, so videos get a text link to the viewer
  if (fileType.startsWith("video/")) {
    return `[url=${viewer}]${name.replace(/[[\]]/g, "")}[/url]`;
  }
  return `[url=${viewer}][img]${url}[/img][/url]`;
}
