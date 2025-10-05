"use client";

import { useState } from "react";
import { useMiniApp } from "@neynar/react";
import { WaitlistForm } from "~/components/WaitlistForm";

interface WaitlistFormData {
  email: string;
  farcasterHandle: string;
  tradingExperience: string;
  interests: string[];
  referralSource: string;
}

/**
 * HomeTab component displays the Tribe waitlist landing page.
 * 
 * This is the main waitlist signup page that showcases the copy trading platform
 * and allows users to join the waitlist for early access.
 */
export function HomeTab() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const { context } = useMiniApp();

  const handleWaitlistSubmit = async (data: WaitlistFormData, _authToken?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          farcasterUsername: data.farcasterHandle || context?.user?.username,
          fid: context?.user?.fid,
          tradingExperience: data.tradingExperience,
          interests: data.interests,
          referralSource: data.referralSource,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess(true);
      } else {
        setError(result.error || 'Failed to join waitlist');
      }
    } catch (err) {
      console.error("Failed to submit:", err);
      setError('Failed to join waitlist. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="px-6 py-4 space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="text-4xl mb-2">📈</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Tribe
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          The first decentralized copy trading platform on Base
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Follow top traders and automate your portfolio. No more manual trading.
        </p>
      </div>

      {/* Key Features Preview */}
      <div className="space-y-3">
        <div className="metric-card feature-highlight">
          <div className="flex items-start space-x-3 p-1">
            <div className="text-2xl">👑</div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Follow Top Traders</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Discover and copy successful traders with proven track records
              </p>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-start space-x-3 p-1">
            <div className="text-2xl">🤖</div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Automated Execution</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Trades are executed automatically within seconds of the lead trader
              </p>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-start space-x-3 p-1">
            <div className="text-2xl">🔒</div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Non-Custodial</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Your funds stay in your control with smart contract security
              </p>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-start space-x-3 p-1">
            <div className="text-2xl">📊</div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Performance Tracking</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Real-time P&L, win rates, and risk management tools
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Waitlist Form */}
      <div className="glass-effect p-6 rounded-xl border border-primary/10">
        <h2 className="text-lg font-semibold text-center mb-4 text-gray-900 dark:text-white">
          Join the Waitlist
        </h2>
        
        <WaitlistForm
          onSubmit={handleWaitlistSubmit}
          isLoading={isLoading}
          error={error}
          success={success}
        />
      </div>

      {/* Social Proof */}
      {!success && (
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            🚀 Be among the first to experience decentralized copy trading
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Early access • Exclusive features • Community perks
          </p>
        </div>
      )}
    </div>
  );
} 