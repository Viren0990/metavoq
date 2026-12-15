import ErpSubNav from "@/components/site/ErpSubNav";

export default function ErpLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ErpSubNav />
      {children}
    </>
  );
}
