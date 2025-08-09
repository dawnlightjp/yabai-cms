export interface BrevoContact {
  email: string;
  attributes?: {
    [key: string]: string | number;
  };
  listIds?: number[];
}

export interface BrevoResponse {
  success: boolean;
  message: string;
}

export async function subscribeToNewsletter(email: string): Promise<BrevoResponse> {
  try {
    const response = await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to subscribe');
    }

    return {
      success: true,
      message: data.message || 'Successfully subscribed!',
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An error occurred',
    };
  }
}