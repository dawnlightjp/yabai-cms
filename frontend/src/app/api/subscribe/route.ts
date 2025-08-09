import { NextResponse } from 'next/server';
import { addContactToList } from '@/lib/brevo';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const data = await addContactToList(email);

    if (data.id) {
      return NextResponse.json({ success: true });
    } else {
      // This handles cases where Brevo returns an error (e.g., invalid email)
      return NextResponse.json({ error: data.message || 'An unknown error occurred.' }, { status: 400 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}
