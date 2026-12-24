import Script from "next/script";

export function UmamiAnalytics() {
  return (
    <Script
      src="https://stats.bakdel.no/script.js"
      data-website-id="00d0d654-511c-4f7b-aa19-00ca993dd100"
      // Only track production, not localhost or preview deployments.
      data-domains="www.bakdel.no,bakdel.no"
    />
  );
}
