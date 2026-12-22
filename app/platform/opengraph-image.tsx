import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "METAVOQ — software for the precious metal and jewellery industry";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: "Jewellery software · CAD · AI", title: "Precious software for precious metals." });
}
