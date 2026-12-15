import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Metavoq Design — jewellery CAD software, coming soon";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: "Metavoq Design · Jewellery CAD", title: "Jewellery CAD that knows what it weighs.", status: "Coming soon" });
}
