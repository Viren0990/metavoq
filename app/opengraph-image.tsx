import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Metavoq — jewellery ERP software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: "Metavoq · Jewellery software", title: "Jewellery ERP software trusted by 500+ shops." });
}
