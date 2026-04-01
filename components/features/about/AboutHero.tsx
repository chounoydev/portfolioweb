"use client";

import { Section } from "@/components/common/Section";
import { Github, Facebook } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function AboutHero() {
  const fullName = "John R. Degamo";
  const [displayed, setDisplayed] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (charIndex < fullName.length) {
      const timeout = setTimeout(() => {
        setDisplayed((prev) => prev + fullName[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, fullName]);

  // Set done state after typing finishes in a separate effect
  useEffect(() => {
    if (charIndex >= fullName.length && !done) {
      const timeout = setTimeout(() => {
        setDone(true);
      }, 50); // small delay to avoid synchronous state update
      return () => clearTimeout(timeout);
    }
  }, [charIndex, done]);

  return (
    <Section className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* BORDER CARD */}
      <div className="w-full max-w-5xl border border-gray-300 dark:border-gray-600 rounded-xl p-6 sm:p-10 shadow-sm hover:shadow-md transition bg-transparent">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-10 items-center">
          {/* IMAGE */}
          <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600">
            <Image
              src="/degamo.jpg"
              alt="Profile"
              fill
              priority
              className="object-cover transition duration-500 hover:scale-105"
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-col gap-5 text-center md:text-left">
            {/* HEADER */}
            <div>
              <h2 className="text-sm font-semibold text-blue-500 tracking-widest">
                ABOUT ME
              </h2>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mt-1 text-black dark:text-white">
                {displayed}
                {!done && (
                  <span className="inline-block w-[3px] h-[1em] ml-1 bg-black dark:bg-white animate-pulse" />
                )}
              </h1>

              <p className="text-gray-500 dark:text-gray-300 text-sm mt-2">
                Cordova, Cebu, Philippines
              </p>
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
              I am passionate about Information Technology, focusing on
              troubleshooting, technical support, and web development.
              I enjoy solving real-world problems and creating clean,
              responsive websites. I continuously improve my skills
              through hands-on projects using modern technologies.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex justify-center md:justify-start gap-5 pt-2">
              <Link
                href="https://github.com/chounoydev"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="hover:text-gray-700 dark:hover:text-gray-200 transition" />
              </Link>

              <Link
                href="https://www.facebook.com/John.degamo.9"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="hover:text-blue-600 transition" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}