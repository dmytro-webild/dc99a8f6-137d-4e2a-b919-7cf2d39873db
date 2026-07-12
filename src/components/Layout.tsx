import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarFullscreen from "@/components/ui/NavbarFullscreen";
import FooterBrand from "@/components/sections/footer/FooterBrand";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarFullscreen
                logo="Joe's Coffee"
                navItems={[
                  { name: "Menu", href: "#menu" },
                  { name: "Find Us", href: "#locations" },
                  { name: "Order Now", href: "https://tally.so/r/ob1MOV" },
                  { name: "Get in touch", href: "https://t.me/SbQkYDjJ" },
                  { name: "Whatsapp", href: "https://wa.me/992008081512" },
                ]}
                ctaButton={{ text: "Order Now", href: "https://tally.so/r/ob1MOV" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterBrand
                brand="Joe's Coffee"
                columns={[
                  {
                    items: [
                      { label: "Menu", href: "#menu" },
                      { label: "Hot Drinks", href: "#menu" },
                      { label: "Pastries", href: "#menu" },
                    ],
                  },
                  {
                    items: [
                      { label: "Find Us", href: "#locations" },
                      { label: "Hours", href: "#locations" },
                      { label: "About", href: "#about" },
                    ],
                  },
                  {
                    items: [
                      { label: "Order Now", href: "https://tally.so/r/ob1MOV" },
                      { label: "Get in touch", href: "https://t.me/SbQkYDjJ" },
                      { label: "Whatsapp", href: "https://wa.me/992008081512" },
                    ],
                  },
                ]}
              />
    </StyleProvider>
  );
}
