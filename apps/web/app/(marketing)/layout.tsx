import { Header } from "@/components/common/Header/Header";
import { Footer } from "@/components/common/Footer/Footer";
import { SkipNav } from "@/components/common/SkipNav";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipNav />
      <Header />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}
