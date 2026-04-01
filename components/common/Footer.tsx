"use client";

import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ── BRAND / LOGO ── */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            {/* Replace with your logo image */}
            <Image
              src="/degamo.jpg"
              alt="SpaceMonkey Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="text-xl font-bold text-white">John degamo</span>
          </div>
          <p className="text-gray-400 text-sm">
            Displays the logo and name of the portfolio, along with a short tagline that highlights my skills or personal mission. This reinforces personal branding and makes the site memorable.
          </p>
        </div>

        {/* ── QUICK LINKS ── */}
        <div className="flex flex-col gap-3">
          <h3 className="text-white font-semibold text-sm">Quick Links</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white transition">
                project
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                contact
              </Link>
            </li>
            <li>
            </li>
          </ul>
        </div>

        {/* ── POLICY / COPYRIGHT ── */}
        <div className="flex flex-col gap-3">
          <h3 className="text-white font-semibold text-sm">Legal</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/privacy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT LINE */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        © 2026 John R. Degamo All rights reserved.
      </div>
    </footer>
  );
}