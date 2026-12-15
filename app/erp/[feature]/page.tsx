import { notFound } from "next/navigation";
import FeaturePageView, { featureMetadata } from "@/components/site/FeaturePageView";
import { featurePages } from "@/lib/content/featurePages";

type Props = { params: Promise<{ feature: string }> };

/** Custom orders has its own hand-built page (app/erp/custom-orders). */
const templated = featurePages.filter((p) => p.path !== "/erp/custom-orders");
const find = (feature: string) => templated.find((p) => p.path === `/erp/${feature}`);

export const dynamicParams = false;

export function generateStaticParams() {
  return templated.map((p) => ({ feature: p.path.replace("/erp/", "") }));
}

export async function generateMetadata({ params }: Props) {
  const page = find((await params).feature);
  return page ? featureMetadata(page) : {};
}

export default async function FeatureRoute({ params }: Props) {
  const page = find((await params).feature);
  if (!page) notFound();
  return <FeaturePageView page={page} />;
}
