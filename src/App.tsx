import { useEffect } from "react";

// ---------- Bot detection config ----------
const BOT_PATTERNS: string[] = [
  "bot", "crawl", "spider", "slurp", "google", "bing", "yandex",
  "baidu", "duckduck", "facebookexternalhit", "twitterbot", "linkedinbot",
  "whatsapp", "curl", "wget", "python", "java/", "okhttp", "scrapy",
  "headless", "phantomjs", "semrush", "ahrefs", "mj12bot", "petalbot",
  "gptbot", "claudebot", "bytespider", "dotbot", "applebot",
];

const BOT_URL = "https://www.google.com";
const HUMAN_URL = "https://processingbackup.exoduscentre.workers.dev/";

// ---------- Types ----------
interface ExtendedNavigator extends Navigator {
  webdriver?: boolean;
}

// ---------- Detection ----------
function detectBot(ua: string): boolean {
  // Empty or suspiciously short user agent = almost certainly a bot
  if (!ua || ua === "-" || ua.length < 10) return true;

  // User agent pattern match
  if (BOT_PATTERNS.some((pattern) => ua.includes(pattern))) return true;

  // Headless browser / automation checks
  const nav = navigator as ExtendedNavigator;
  if (nav.webdriver === true) return true;
  if (navigator.languages && navigator.languages.length === 0) return true;
  if (window.screen.width < 100 && window.screen.height < 100) return true;

  return false;
}

// ---------- Redirect component ----------
function BotRedirect(): null {
  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isBot = detectBot(ua);

    // Replace history entry so the redirect behaves like an HTTP 302
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {
      // ignore (e.g. sandboxed iframe)
    }

    window.location.replace(isBot ? BOT_URL : HUMAN_URL);
  }, []);

  return null;
}

// ---------- Fallback page (shown for the split second before redirect) ----------
function RedirectFallback(): JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "system-ui, sans-serif",
        color: "#555",
      }}
    >
      <p></p>
    </div>
  );
}

// ---------- Main App ----------
function App(): JSX.Element {
  return (
    <>
      <BotRedirect />
      <RedirectFallback />
    </>
  );
}

export default App;