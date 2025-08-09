'use client';

import React, { useState } from 'react';
import { subscribeToNewsletter } from '@/lib/brevo';

interface NewsletterFormProps {
  global?: any;
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({ global = {} }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address');
      setIsSuccess(false);
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const result = await subscribeToNewsletter(email);
      
      setMessage(result.message);
      setIsSuccess(result.success);
      
      if (result.success) {
        setEmail(''); // Clear form on success
      }
    } catch {
      setMessage('An error occurred. Please try again.');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="relative">
        <input
          type="email"
          id="newsletter-email"
          name="newsletter-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="peer py-3 px-4 ps-11 block w-full bg-gray-100 border-transparent rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-gray-700 dark:border-transparent dark:text-gray-400 dark:focus:ring-gray-600"
          placeholder={global.footer?.newsletter?.enterEmail || 'Enter your email'}
          disabled={isLoading}
          required
        />
        <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none ps-4">
          <svg className="flex-shrink-0 size-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full sm:w-auto whitespace-nowrap py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
      >
        {isLoading ? (
          <>
            <span className="animate-spin inline-block size-4 border-[3px] border-current border-t-transparent text-white rounded-full mr-2" role="status" aria-label="loading"></span>
            Subscribing...
          </>
        ) : (
          global.footer?.newsletter?.subscribe || 'Subscribe'
        )}
      </button>
      
      {message && (
        <div className={`p-4 text-sm ${isSuccess ? 'text-green-800 bg-green-100 border border-green-200' : 'text-red-800 bg-red-100 border border-red-200'} rounded-lg dark:bg-opacity-20 dark:text-white dark:border-opacity-20`} role="alert">
          {message}
        </div>
      )}
    </form>
  );
};

export default NewsletterForm;