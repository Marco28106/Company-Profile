"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const path = usePathname();
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold text-blue-600">SkyTech</Link>
        <div className="space-x-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href}
              className={`hover:text-blue-600 ${path === link.href ? "text-blue-600 font-semibold" : "text-gray-700"}`}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
