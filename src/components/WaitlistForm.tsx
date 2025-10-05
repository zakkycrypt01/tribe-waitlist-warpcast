"use client";
import { useState } from "react";
import { useMiniApp } from "@neynar/react";

interface WaitlistFormData {
  email: string;
  farcasterHandle: string;
  tradingExperience: string;
  interests: string[];
  referralSource: string;
}

interface WaitlistFormProps {
  onSubmit: (data: WaitlistFormData, authToken?: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

export function WaitlistForm({ onSubmit, isLoading, error, success }: WaitlistFormProps) {
  const { context } = useMiniApp();
  
  const [formData, setFormData] = useState<WaitlistFormData>({
    email: "",
    farcasterHandle: context?.user?.username || "",
    tradingExperience: "",
    interests: [],
    referralSource: "",
  });

  const [_focusedField, _setFocusedField] = useState<string | null>(null);

  const tradingExperienceOptions = [
    { value: "beginner", label: "Beginner (0-1 years)" },
    { value: "intermediate", label: "Intermediate (1-3 years)" },
    { value: "advanced", label: "Advanced (3+ years)" },
    { value: "professional", label: "Professional Trader" },
  ];

  const interestOptions = [
    { value: "copy-trading", label: "Copy Trading" },
    { value: "lead-trading", label: "Becoming a Lead Trader" },
    { value: "defi", label: "DeFi Strategies" },
    { value: "risk-management", label: "Risk Management" },
    { value: "automated-trading", label: "Automated Trading" },
  ];

  const referralSources = [
    { value: "farcaster", label: "Farcaster" },
    { value: "twitter", label: "Twitter/X" },
    { value: "friend", label: "Friend Referral" },
    { value: "search", label: "Google Search" },
    { value: "other", label: "Other" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || success) return;
    
    // Pass auth context if available
    const authToken = context?.user ? "dummy-token" : undefined; // In a real app, get actual token
    
    await onSubmit(formData, authToken);
  };

  const handleInterestChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  if (success) {
    return (
      <div className="form-container">
        <div className="card success-state text-center animate-slideInUp">
          <div className="success-icon floating">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
                <path
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-3xl font-bold mb-4 text-green-600">You&apos;re on the list! 🎉</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
            Welcome to the Tribe community. We&apos;ll notify you as soon as we launch!
          </p>
          <div className="card bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-6 rounded-xl border border-blue-500/30">
            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
              💡 <strong>What&apos;s next?</strong> Follow us on Farcaster for updates and early access opportunities.
            </p>
          </div>
          {context?.user && (
            <div className="mt-6 p-4 bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-xl">
              <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                ✅ Your Farcaster account (@{context.user.username}) has been linked to your waitlist entry.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="form-container">
        <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6">
          <div className={`form-group ${_focusedField === 'email' ? 'focused' : ''}`}>
            <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              required
              className="input w-full"
              placeholder="your@email.com"
              value={formData.email}
              onFocus={() => _setFocusedField('email')}
              onBlur={() => _setFocusedField(null)}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          <div className={`form-group ${_focusedField === 'farcasterHandle' ? 'focused' : ''}`}>
            <label htmlFor="farcasterHandle" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
              Farcaster Handle
            </label>
            <input
              type="text"
              id="farcasterHandle"
              className="input w-full"
              placeholder="@username"
              value={formData.farcasterHandle}
              onFocus={() => _setFocusedField('farcasterHandle')}
              onBlur={() => _setFocusedField(null)}
              onChange={(e) => setFormData(prev => ({ ...prev, farcasterHandle: e.target.value }))}
            />
            {context?.user?.username && (
              <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center">
                <span className="mr-2">✅</span>
                Auto-filled from your connected Farcaster account (@{context.user.username})
              </p>
            )}
          </div>

            <div className="form-group">
              <label htmlFor="tradingExperience" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                Trading Experience *
              </label>
              <select
                id="tradingExperience"
                required
                className="input w-full"
                value={formData.tradingExperience}
                onChange={(e) => setFormData(prev => ({ ...prev, tradingExperience: e.target.value }))}
              >
                <option value="">Select your experience level</option>
                {tradingExperienceOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>            <div className="form-group">
              <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                What interests you most? <span className="text-gray-500 dark:text-gray-400 text-sm">(Select all that apply)</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                {interestOptions.map(option => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`interest-${option.value}`}
                      checked={formData.interests.includes(option.value)}
                      onChange={() => handleInterestChange(option.value)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor={`interest-${option.value}`} className="text-sm font-medium cursor-pointer text-gray-900 dark:text-white">
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

          <div className={`form-group ${_focusedField === 'referralSource' ? 'focused' : ''}`}>
            <label htmlFor="referralSource" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
              How did you hear about Tribe?
            </label>
            <select
              id="referralSource"
              className="input w-full"
              value={formData.referralSource}
              onFocus={() => _setFocusedField('referralSource')}
              onBlur={() => _setFocusedField(null)}
              onChange={(e) => setFormData(prev => ({ ...prev, referralSource: e.target.value }))}
            >
              <option value="">Select source</option>
              {referralSources.map(source => (
                <option key={source.value} value={source.value}>
                  {source.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-xl animate-slideInUp">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-red-500 text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {context?.user && (
          <div className="p-4 bg-gradient-to-r from-blue-900/20 to-green-900/20 border border-blue-500/30 rounded-xl">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                Connected as @{context.user.username} (FID: {context.user.fid})
              </p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="cta-gradient w-full py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-medium text-white"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="font-medium">Joining waitlist...</span>
            </span>
          ) : (
            <span className="font-medium">Join the Waitlist 🚀</span>
          )}
        </button>

                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center leading-relaxed">
            By joining, you agree to receive updates about Tribe. We respect your privacy and won&apos;t spam you.
          </p>
        </form>
      </div>
    </div>
  );
}