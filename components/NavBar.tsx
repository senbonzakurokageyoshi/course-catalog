'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/filter', label: 'Filter' },
  { href: '/my-courses', label: 'My Courses (GraphQL)' },
  { href: '/my-courses-rest', label: 'My Courses (REST)' },
  { href: '/about', label: 'About' },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-4">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`px-3 py-2 rounded hover:bg-slate-100 hover:text-blue-600 transition-colors ${
            pathname === href ? 'text-blue-600 font-semibold' : 'text-gray-600'
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
