import Link from "next/link";
import Brand, { Wordmark } from "@/components/Brand";
import { DuneSunrise } from "@/components/Footer";
import { signInUrl } from "@/lib/app-url";
import { NAV_LINKS } from "@/lib/home";
import { FIRMS_PATH } from "@/lib/site";

const linkCls = "inline-flex min-h-8 items-center text-muted transition-colors hover:text-ink";

/** The home page ends like the accounting-firm page: dunes at sunrise (Footer.tsx, L10). */
export default function HomeFooter() {
  return (
    <footer className="footer-scene overflow-clip border-t border-line max-lg:pb-[env(safe-area-inset-bottom)]">
      <div className="container-x relative z-10 pt-14 sm:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Wordmark className="h-[28px]" />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              We build and run AI for the finance work of growing businesses, with a person approving what matters.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-1 text-[14px] lg:max-w-xl lg:justify-end lg:pt-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#book" className={linkCls}>
                  Book a call
                </a>
              </li>
              <li>
                <Link href={FIRMS_PATH} className={linkCls}>
                  <span>
                    <Brand /> for accounting firms
                  </span>
                </Link>
              </li>
              {signInUrl && (
                <li>
                  <a href={signInUrl} className={linkCls}>
                    <span>
                      Sign in to <Brand />
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-1 border-t border-line pt-5 text-[13px] text-muted sm:flex-row sm:justify-between">
          <p>
            © 2026 <Brand />. oneth.ai
          </p>
          <p>A free 20-minute call. No commitment.</p>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none -mt-20 h-[clamp(300px,32.5vw,640px)] w-full">
        <DuneSunrise />
      </div>
    </footer>
  );
}
