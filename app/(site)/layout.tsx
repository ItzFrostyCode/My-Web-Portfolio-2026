import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

/** The new light, green design. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-light min-h-screen bg-paper font-ui text-graphite antialiased">
      <SiteHeader />
      <SmoothScroll>{children}</SmoothScroll>
      <SiteFooter />
    </div>
  );
}
