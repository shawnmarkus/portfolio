import React, { lazy, Suspense } from "react";
import "./index.css";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { usePortfolioData } from "./hooks/usePortfolioData";

const BelowFold = lazy(() => import("./components/BelowFold"));

interface FooterProps {
  name: string;
}

function Footer({ name }: FooterProps): React.JSX.Element {
  return (
    <footer className="relative z-10 px-6 md:px-16 py-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-muted">
      <span>© 2026 {name}</span>
      <span>
        Built with React + TypeScript + Tailwind · Data-driven via JSON
      </span>
    </footer>
  );
}

export default function App(): React.JSX.Element {
  const data = usePortfolioData();
  const { meta } = data;
  return (
    <div className="min-h-screen bg-bg text-text font-sans">
      <Cursor />
      <Navbar resumeUrl={meta.resume_url} />
      <main>
        <Hero data={data} resumeUrl={meta.resume_url} />
        <Suspense fallback={null}>
          <BelowFold data={data} />
        </Suspense>
      </main>
      <Footer name={meta.name} />
    </div>
  );
}
