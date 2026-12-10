import Script from "next/script";
import { AnalyticsEvents } from "./AnalyticsEvents";

export function Analytics() {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER?.trim();

  if (
    provider === "plausible" &&
    process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL?.trim()
  ) {
    return (
      <>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}",
          }}
        />
        <Script
          defer
          src={process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL.trim()}
          strategy="afterInteractive"
        />
        <AnalyticsEvents />
      </>
    );
  }

  if (provider === "ga" && process.env.NEXT_PUBLIC_GA_ID?.trim()) {
    const id = process.env.NEXT_PUBLIC_GA_ID.trim();
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(id)},{anonymize_ip:true});`}
        </Script>
        <AnalyticsEvents />
      </>
    );
  }

  return null;
}
