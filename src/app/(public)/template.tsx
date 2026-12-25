import Footer from "@/components/website/template/Footer";
import Header from "@/components/website/template/Header";
import LoadingComponent from "@/components/website/template/LoadingComponent";
import { ReactNode, Suspense } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={<LoadingComponent />}>
        <Header />
      </Suspense>
      <main>{children}</main>
      <Footer />
    </>
  );
}
