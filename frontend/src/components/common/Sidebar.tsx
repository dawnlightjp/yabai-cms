import React from 'react';
import Link from 'next/link';

interface SidebarProps {
  global?: any;
  categories?: any[];
}

const Sidebar: React.FC<SidebarProps> = ({ global = {}, categories = [] }) => {
  return (
    <aside style={{width: '16rem', backgroundColor: '#f3f4f6', padding: '1rem'}}>
      {/* Sidebar content will go here */}
      <h2 style={{fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem'}}>{global.sidebar?.categories || 'Categories'}</h2>
      <ul>
        {categories.map((category: any) => (
          <li key={category.slug.current}>
            <Link href={`/categories/${category.slug.current}`}>{category.name}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
