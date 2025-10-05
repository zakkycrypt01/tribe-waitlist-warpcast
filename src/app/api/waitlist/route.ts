import { NextRequest, NextResponse } from 'next/server';

interface WaitlistEntry {
  email: string;
  walletAddress?: string;
  farcasterUsername?: string;
  fid?: number;
  tradingExperience?: string;
  interests?: string[];
  referralSource?: string;
  timestamp: string;
  ipAddress?: string;
}

// Simple in-memory storage for demo (in production, use a database)
const waitlistEntries: WaitlistEntry[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { 
      email, 
      walletAddress, 
      farcasterUsername, 
      fid,
      tradingExperience,
      interests,
      referralSource
    } = body;

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Valid email address is required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingEntry = waitlistEntries.find(entry => entry.email === email);
    if (existingEntry) {
      return NextResponse.json(
        { error: 'Email already registered for waitlist' },
        { status: 409 }
      );
    }

    // Create new waitlist entry
    const newEntry: WaitlistEntry = {
      email,
      walletAddress,
      farcasterUsername,
      fid,
      tradingExperience,
      interests,
      referralSource,
      timestamp: new Date().toISOString(),
      ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown',
    };

    waitlistEntries.push(newEntry);

    console.log(`New waitlist signup: ${email}`, {
      totalSignups: waitlistEntries.length,
      farcaster: farcasterUsername ? `@${farcasterUsername}` : 'Not connected',
      wallet: walletAddress ? 'Connected' : 'Not connected',
      experience: tradingExperience || 'Not specified',
      interests: interests?.length ? interests.join(', ') : 'None selected',
      referralSource: referralSource || 'Not specified'
    });

    return NextResponse.json({
      success: true,
      message: 'Successfully joined the waitlist!',
      position: waitlistEntries.length
    });

  } catch (error) {
    console.error('Waitlist signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return waitlist stats (without exposing emails)
  return NextResponse.json({
    totalSignups: waitlistEntries.length,
    message: 'Tribe Waitlist Stats'
  });
}