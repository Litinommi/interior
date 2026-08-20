import { Outlet } from "react-router-dom";
import { SkipLink } from "./SkipLink";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { MobileStickyCta } from "./MobileStickyCta";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <LocalBusinessSchema />
      <Header />
      <main id="main-content" className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </div>
  );
}
