'use client';

import React, { useState, useEffect } from 'react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: any[]; // Portable Text content array
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ content }) => {
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  // Extract headings from Portable Text content
  useEffect(() => {
    const extractHeadings = (blocks: any[]): TocItem[] => {
      const headings: TocItem[] = [];
      
      blocks?.forEach((block, index) => {
        if (block._type === 'block' && ['h1', 'h2', 'h3', 'h4'].includes(block.style)) {
          const text = block.children?.map((child: any) => child.text).join('') || '';
          const id = `heading-${index}-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          const level = parseInt(block.style.substring(1)); // h1 -> 1, h2 -> 2, etc.
          
          if (text.trim()) {
            headings.push({ id, text, level });
          }
        }
      });
      
      return headings;
    };

    if (content && Array.isArray(content)) {
      const headings = extractHeadings(content);
      setTocItems(headings);
    }
  }, [content]);

  // Handle scroll to update active heading
  useEffect(() => {
    const handleScroll = () => {
      const headingElements = tocItems.map(item => document.getElementById(item.id));
      
      let currentActiveId = '';
      for (let i = headingElements.length - 1; i >= 0; i--) {
        const element = headingElements[i];
        if (element && element.getBoundingClientRect().top <= 100) {
          currentActiveId = tocItems[i].id;
          break;
        }
      }
      
      setActiveId(currentActiveId);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Set initial active heading
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (tocItems.length === 0) {
    return null;
  }

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
      <div className="flex items-center mb-4">
        <svg 
          className="w-5 h-5 text-gray-600 mr-2" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M4 6h16M4 12h16M4 18h7" 
          />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900">Table of Contents</h3>
      </div>
      
      <nav className="space-y-1">
        {tocItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToHeading(item.id)}
            className={`block w-full text-left py-1 px-2 text-sm rounded transition-colors duration-200 ${
              activeId === item.id
                ? 'bg-blue-100 text-blue-700 font-medium'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
            style={{ paddingLeft: `${(item.level - 1) * 12 + 8}px` }}
          >
            {item.text}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default TableOfContents;