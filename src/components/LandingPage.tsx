"use client";

import { useEffect, useState } from "react";
import styles from "~/app/page.module.css";
import { WaitlistForm } from "~/components/WaitlistForm";

interface WaitlistFormData {
  email: string;
  farcasterHandle: string;
  tradingExperience: string;
  interests: string[];
  referralSource: string;
}

function TerminalText({ text, delay = 1800, speed = 50 }: { text: string; delay?: number; speed?: number }) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCursor(true);
      let currentIndex = 0;
      const typeInterval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, speed);
    
      return () => {
        clearTimeout(timer);
      };
    }, delay);

    return () => {
      setShowCursor(false);
    };
  }, [text, delay, speed]);

  return (
    <div className={`${styles.description} terminal-text`}>
      {displayedText}
      {showCursor && <span className="terminal-cursor">|</span>}
    </div>
  );
}

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleWaitlistSubmit = async (data: WaitlistFormData, authToken?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (authToken) headers.Authorization = `Bearer ${authToken}`;

      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers,
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to join waitlist");
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>{/* Reserved for header content if needed */}</header>

      <div className={styles.content}>
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={`${styles.title} glitch-reveal`} data-text="Tribe">
              <span className="gradient-text">Tribe</span>
            </h1>
            <p className={`${styles.tagline} glitch-reveal-subtitle`} data-text="Follow. Copy. Profit. Together.">
              Follow. Copy. Profit. Together.
            </p>
            <TerminalText
              text="Join the waitlist for Tribe - the revolutionary decentralized copy trading platform on Base. Follow expert traders, automatically replicate their strategies, and earn together in a transparent, secure environment."
              delay={1800}
              speed={50}
            />
          </div>
        </div>

        <div className={styles.features}>
          <div className={styles.featureGrid}>
            {[
              {
                title: "Copy Expert Traders",
                desc: "Automatically replicate the strategies of top-performing traders on the Base network.",
              },
              {
                title: "Non-Custodial & Secure",
                desc: "Your funds remain in your control with transparent, audited smart contracts.",
              },
              {
                title: "Real-Time Execution",
                desc: "Lightning-fast trade replication within seconds of the lead trader's transaction.",
              },
              {
                title: "Earn as a Lead Trader",
                desc: "Share your strategies and earn performance fees from successful trades.",
              },
            ].map((f, i) => (
              <div key={f.title} className={`${styles.cardFlipContainer} animate-slideInUp`} style={{ animationDelay: `${0.1 * (i + 1)}s` }}>
                <div className={styles.cardFlipInner}>
                  <div className={styles.cardFront}>
                    <div className={styles.featureIcon}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <h3 className={styles.featureTitle}>{f.title}</h3>
                    <p className={styles.featureDescription}>{f.desc}</p>
                  </div>
                  <div className={styles.cardBack}>
                    <div className={styles.featureIcon}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <h3 className={styles.featureTitle}>{f.title}</h3>
                    <p className={styles.featureDescription}>{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.waitlistSection}>
          <div className="card">
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Join the Waitlist</h2>
              <p className={styles.formSubtitle}>Be among the first to experience the future of decentralized copy trading.</p>
            </div>
            <WaitlistForm onSubmit={handleWaitlistSubmit} isLoading={isLoading} error={error} success={success} />
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statGrid}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>10s</div>
              <div className={styles.statLabel}>Trade Execution Time</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>2%</div>
              <div className={styles.statLabel}>Performance Fee Cap</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>100%</div>
              <div className={styles.statLabel}>Non-Custodial</div>
            </div>
          </div>
        </div>

        <div className={styles.faq}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            {[
              {
                q: "How does copy trading work?",
                a: "When you follow a lead trader, our smart contracts automatically replicate their trades proportionally to your allocated funds. You maintain full control of your assets.",
              },
              {
                q: "Is my money safe?",
                a: "Yes! All funds are held in non-custodial smart contracts. You can withdraw your funds at any time, and our contracts will be fully audited before launch.",
              },
              {
                q: "What are the fees?",
                a: "Lead traders earn up to 2% performance fees only on profitable trades. There are no subscription fees or hidden costs.",
              },
              {
                q: "When will Tribe launch?",
                a: "We're targeting early 2025 for our beta launch. Waitlist members will get priority access and exclusive early adopter benefits.",
              },
            ].map((f) => (
              <div key={f.q} className="card">
                <h3 className={styles.faqQuestion}>{f.q}</h3>
                <p className={styles.faqAnswer}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
