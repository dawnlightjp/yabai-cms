'use client';

import { useState, FormEvent } from 'react';

export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage('');

    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      setMessage('Success! Thank you for subscribing.');
      setEmail('');
    } else {
      setMessage(`Error: ${data.error || 'Please try again.'}`);
    }
    setIsLoading(false);
  };

  return (
    <div className="p-4 border rounded-md">
      <h3 className="text-lg font-semibold">Subscribe to New Articles</h3>
      <form onSubmit={handleSubmit} className="mt-2 flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          required
          className="px-3 py-2 border rounded-md flex-grow"
          aria-label="Email for subscription"
        />
        <button 
          type="submit" 
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isLoading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>
      {message && <p className="mt-2 text-sm">{message}</p>}
    </div>
  );
}
