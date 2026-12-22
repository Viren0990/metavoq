import Image from "next/image";
import Link from "next/link";

/** The mark from dmdgold.com, paired with the METAVOQ wordmark. */
export default function Logo({ size = 44, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <Link href="/" aria-label="METAVOQ home" style={{ display: "inline-flex", alignItems: "center", gap: "12px", color: "#1C1813" }}>
      <Image src="/metavoq-logo.png" alt="" width={Math.round((size * 300) / 282)} height={size} priority={priority} />
      <span style={{ fontFamily: "var(--font-michroma), sans-serif", fontSize: "18px", letterSpacing: ".12em" }}>METAVOQ</span>
    </Link>
  );
}
