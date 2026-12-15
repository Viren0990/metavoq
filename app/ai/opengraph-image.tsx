import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Metavoq AI — AI for jewellers";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: "Metavoq AI", title: "An AI fluent in the language of gold.", status: "Coming soon" });
}
