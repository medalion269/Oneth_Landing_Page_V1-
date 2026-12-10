import ScrollManager from "@/components/ScrollManager";
import BookCall from "@/components/home/BookCall";
import Build from "@/components/home/Build";
import HomeFooter from "@/components/home/HomeFooter";
import HomeHero from "@/components/home/HomeHero";
import HomeNav from "@/components/home/HomeNav";
import HomeTabBar from "@/components/home/HomeTabBar";
import Hours from "@/components/home/Hours";
import { PicksProvider } from "@/components/home/Picks";
import Promises from "@/components/home/Promises";
import Proof from "@/components/home/Proof";
import Questions from "@/components/home/Questions";
import Steps from "@/components/home/Steps";
import Workflow from "@/components/home/Workflow";
import "@/components/home/home.css";

/**
 * oneth.ai: AI for the finance work of any business (docs/DECISIONS.md, L33, L36). One ask, a free 20-minute call, repeated
 * down the page. The page for UAE accounting firms that was here until 5 Dec 2026 lives at /accounting-firms.
 * Its metadata is the root layout's (lib/site.ts).
 */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <HomeNav />
      <PicksProvider>
        <main id="main">
          <HomeHero />
          <Hours />
          <Workflow />
          <Build />
          <Steps />
          <Proof />
          <Promises />
          <Questions />
          <BookCall />
        </main>
      </PicksProvider>
      <HomeFooter />
      <HomeTabBar />
      <ScrollManager />
    </>
  );
}
