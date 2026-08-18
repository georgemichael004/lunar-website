import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { footerNavigation } from "@/data/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#212761] text-white pt-16 sm:pt-20 pb-12 border-t border-white/10" role="contentinfo">
      <Container>
        {/* Main Footer Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          {/* Brand & Description Column (4 cols) */}
          <div className="lg:col-span-4">
            <div className="mb-5">
              <Image
                src="/brand/lunar-logo-no-bg.png"
                alt="Lunar ERP"
                width={140}
                height={36}
                style={{ width: "auto" }}
                className="brightness-0 invert h-8 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#E6E8EF]/75 leading-relaxed max-w-sm mb-6">
              Lunar brings sales, inventory, purchasing, finance and everyday business operations into one connected system.
            </p>
          </div>

          {/* Product (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-2.5">
              {footerNavigation.product.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#E6E8EF]/70 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5">
              {footerNavigation.solutions.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#E6E8EF]/70 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Company (2 cols) */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5">
                {footerNavigation.resources.map((item) => (
                  <li key={item.name}>
                    {item.isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-[#E6E8EF]/70 hover:text-white transition-colors"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-[#E6E8EF]/70 hover:text-white transition-colors"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Company
              </h3>
              <ul className="space-y-2.5">
                {footerNavigation.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#E6E8EF]/70 hover:text-white transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Account (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Account
            </h3>
            <ul className="space-y-2.5">
              {footerNavigation.account.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#E6E8EF]/70 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#E6E8EF]/60">
          <p>© {currentYear} Lunar ERP. All rights reserved.</p>
          <p className="text-[#E6E8EF]/40">One business. One connected system.</p>
        </div>
      </Container>
    </footer>
  );
}
