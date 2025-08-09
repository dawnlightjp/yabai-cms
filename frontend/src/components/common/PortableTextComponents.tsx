'use client';

import React from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

// Helper function to generate heading IDs
const generateHeadingId = (children: any, level: number): string => {
  const text = React.Children.toArray(children).join('').toString();
  return `heading-${level}-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
};

const PortableTextComponents = {
  types: {
    image: ({ value }: any) => {
      const imageUrl = urlFor(value).width(800).height(600).url();
      
      return (
        <figure className="my-8">
          <Image
            src={imageUrl}
            alt={value.alt || 'Article image'}
            width={800}
            height={600}
            className="rounded-lg shadow-lg w-full h-auto"
            style={{ aspectRatio: '4/3', objectFit: 'cover' }}
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-gray-600 mt-2 italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    normal: ({ children }: any) => <p className="mb-4">{children}</p>,
    h1: ({ children }: any) => {
      const id = generateHeadingId(children, 1);
      return <h1 id={id} className="text-3xl font-bold mb-6 mt-8 scroll-mt-4">{children}</h1>;
    },
    h2: ({ children }: any) => {
      const id = generateHeadingId(children, 2);
      return <h2 id={id} className="text-2xl font-semibold mb-4 mt-6 scroll-mt-4">{children}</h2>;
    },
    h3: ({ children }: any) => {
      const id = generateHeadingId(children, 3);
      return <h3 id={id} className="text-xl font-medium mb-3 mt-5 scroll-mt-4">{children}</h3>;
    },
    h4: ({ children }: any) => {
      const id = generateHeadingId(children, 4);
      return <h4 id={id} className="text-lg font-medium mb-2 mt-4 scroll-mt-4">{children}</h4>;
    },
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-blue-500 pl-4 italic my-6 text-gray-700">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }: any) => <li className="mb-1">{children}</li>,
    number: ({ children }: any) => <li className="mb-1">{children}</li>,
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-bold">{children}</strong>,
    em: ({ children }: any) => <em className="italic">{children}</em>,
    code: ({ children }: any) => (
      <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    link: ({ value, children }: any) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        {children}
      </a>
    ),
  },
};

export default PortableTextComponents;