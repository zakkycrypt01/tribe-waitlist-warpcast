'use client';

import { Button } from '../Button';
import { ShareButton } from '../Share';

/**
 * ActionsTab component showcases Tribe copy trading features and capabilities.
 * 
 * This tab provides a preview of what users can expect from the full Tribe platform,
 * including trader discovery, portfolio management, and performance tracking features.
 */
export function ActionsTab() {
  const features = [
    {
      title: "Trader Discovery",
      description: "Browse top-performing traders on Base network",
      icon: "🔍",
      details: [
        "Real-time performance metrics",
        "Win rate and P&L tracking", 
        "Risk assessment scores",
        "Portfolio composition analysis"
      ]
    },
    {
      title: "Smart Copy Trading",
      description: "Automatically mirror successful trading strategies",
      icon: "🤖",
      details: [
        "Sub-10 second execution speed",
        "Customizable position sizing",
        "Stop-loss & take-profit settings",
        "Portfolio allocation limits"
      ]
    },
    {
      title: "Risk Management", 
      description: "Built-in protection for your investments",
      icon: "🛡️",
      details: [
        "Maximum drawdown controls",
        "Per-trade size limits",
        "Emergency stop mechanisms",
        "Diversification enforcement"
      ]
    },
    {
      title: "Performance Analytics",
      description: "Comprehensive tracking and reporting tools", 
      icon: "📊",
      details: [
        "Real-time P&L calculations",
        "Trade history & attribution",
        "Risk-adjusted returns",
        "Benchmark comparisons"
      ]
    }
  ];

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Platform Features
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          What you&apos;ll get with Tribe when we launch
        </p>
      </div>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="metric-card">
            <div className="flex items-center space-x-3 mb-3">
              <div className="text-2xl">{feature.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            </div>
            <ul className="space-y-1 ml-4">
              {feature.details.map((detail, idx) => (
                <li key={idx} className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                  <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="feature-highlight p-4 rounded-lg">
        <div className="text-center space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            🚀 Ready to Get Started?
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Join the waitlist to be notified when Tribe launches
          </p>
          <div className="flex space-x-2 justify-center">
            <Button 
              onClick={() => window.location.reload()}
              className="cta-gradient px-4 py-2 text-sm rounded-lg"
            >
              Join Waitlist
            </Button>
            <ShareButton 
              buttonText="Share"
              cast={{
                text: "Check out Tribe - the future of decentralized copy trading on Base! 🚀📈",
                embeds: [`${process.env.NEXT_PUBLIC_URL || 'https://your-app-url.com'}`]
              }}
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Built on Base • Powered by smart contracts • Non-custodial
        </p>
      </div>
    </div>
  );
}
