import { useEffect, useState } from "react";
import type { PortfolioData } from "../types";
import localData from "../data/portfolio.json";

/**
 * Set VITE_DATA_URL in .env to refresh data from a remote GitHub-hosted JSON.
 * Leave empty to use the bundled src/data/portfolio.json.
 *
 * The bundled data always renders first; the remote copy is a background
 * refresh, so a slow or unreachable URL can never block first paint.
 *
 * Example:
 *   VITE_DATA_URL=https://raw.githubusercontent.com/USER/REPO/main/portfolio.json
 */
const REMOTE_URL: string = import.meta.env.VITE_DATA_URL ?? "";

export function usePortfolioData(): PortfolioData {
  const [data, setData] = useState<PortfolioData>(localData as PortfolioData);

  useEffect(() => {
    if (!REMOTE_URL) return;

    const controller = new AbortController();

    fetch(REMOTE_URL, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<PortfolioData>;
      })
      .then((remote) => setData(remote))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        console.warn("Remote data fetch failed — keeping bundled data.", error);
      });

    return () => controller.abort();
  }, []);

  return data;
}
