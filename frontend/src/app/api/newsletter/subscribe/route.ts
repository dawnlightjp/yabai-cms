import { NextRequest, NextResponse } from 'next/server';

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_LIST_ID = process.env.BREVO_LIST_ID;

export async function POST(request: NextRequest) {
  try {
    if (!BREVO_API_KEY) {
      return NextResponse.json(
        { message: 'Brevo API key not configured' },
        { status: 500 }
      );
    }

    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { message: 'Valid email address is required' },
        { status: 400 }
      );
    }

    // Add contact to Brevo
    const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': BREVO_API_KEY,
      },
      body: JSON.stringify({
        email: email,
        listIds: BREVO_LIST_ID ? [parseInt(BREVO_LIST_ID)] : undefined,
        updateEnabled: true, // Update contact if already exists
      }),
    });

    const brevoData = await brevoResponse.json();

    if (!brevoResponse.ok) {
      // If contact already exists, that's still a success
      if (brevoData.code === 'duplicate_parameter') {
        return NextResponse.json({
          message: 'Email already subscribed',
          success: true,
        });
      }

      console.error('Brevo API error:', brevoData);
      return NextResponse.json(
        { message: 'Failed to subscribe to newsletter' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Successfully subscribed to newsletter!',
      success: true,
    });

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}