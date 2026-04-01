"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Mail, Facebook } from "lucide-react";
import { Section } from "@/components/common/Section";
import { useEffect, useState } from "react";

// Skills Data
const skills = [
  { name: "HTML", level: 90, color: "bg-orange-500" },
  { name: "CSS", level: 85, color: "bg-blue-500" },
  { name: "JavaScript", level: 50, color: "bg-yellow-400" },
  { name: "React", level: 75, color: "bg-cyan-400" },
  { name: "Next.js", level: 70, color: "bg-black" },
  { name: "Tailwind CSS", level: 80, color: "bg-teal-400" },
];

// Education Data
const education = [
  { level: "Elementary School", school: "Bang-bang Elementary School", years: "2016 - 2017" },
  { level: "Junior High School", school: "Cordova National High School", years: "2018 - 2020" },
  { level: "Senior High School", school: "Cordova National High School", years: "2021 - 2023" },
  { level: "College", school: "Cordova Public College", years: "2023 - Present" },
];

export function Hero() {
  const fullName = "John R. Degamo";
  const [displayed, setDisplayed] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [animateSkills, setAnimateSkills] = useState(false);
  const [typingFinished, setTypingFinished] = useState(false);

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

  // Trigger skills animation after typing finished
  useEffect(() => {
    if (charIndex >= fullName.length) {
      const timeout = setTimeout(() => {
        setTypingFinished(true);
        setAnimateSkills(true);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [charIndex]);

  return (
    <>
      {/* HERO SECTION */}
      <Section className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="space-y-8 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              I Build Custom <br />
              <span className="text-blue-600">Website Solutions</span>
              <br />
              That Help Your
              <span className="text-blue-500"> Business Grow</span>
            </h1>

            {/* NAME */}
            <h2 className="text-xl font-semibold text-muted-foreground min-h-[28px]">
              {displayed}
              {!typingFinished && <span className="animate-pulse ml-1">|</span>}
            </h2>

            <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0">
              I&apos;m an IT student and aspiring developer focused on creating fast,
              modern, and user-friendly websites using React, Next.js, and Tailwind CSS.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/blog">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  View My Blog
                </Button>
              </Link>

              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" download>
                <Button size="lg" variant="outline" className="group">
                  Download Resume
                  <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                </Button>
              </a>
            </div>

            {/* SOCIALS */}
            <div className="flex gap-5 justify-center lg:justify-start pt-3">
              <Link href="https://github.com/chounoydev" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition">
                <Github className="h-6 w-6" />
              </Link>
              <Link href="mailto:johndegamo45@gmail.com" className="hover:scale-110 transition">
                <Mail className="h-6 w-6" />
              </Link>
              <Link href="https://www.facebook.com/John.degamo.9" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition">
                <Facebook className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-[420px] h-[420px] bg-blue-100 rounded-full blur-3xl opacity-70"></div>
            <div className="relative z-10 w-[420px] h-[420px] rounded-full overflow-hidden shadow-xl border border-gray-200">
              <Image
                src="/degamo.jpg"
                alt="John Degamo"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
                priority
              />
            </div>
          </div>

        </div>
      </Section>

      {/* SKILLS */}
      <Section className="bg-gray-50 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          {skills.map((skill, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-32 font-semibold">{skill.name}</span>
              <div className="w-full h-4 bg-gray-300 rounded overflow-hidden">
                <div
                  className={`${skill.color} h-4 rounded`}
                  style={{
                    width: animateSkills ? `${skill.level}%` : "0%",
                    transition: `width 1.2s ease ${i * 150}ms`,
                  }}
                />
              </div>
              <span className="w-12 text-right font-medium">
                {animateSkills ? `${skill.level}%` : "0%"}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* EDUCATION */}
      <Section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Educational Background
        </h2>
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          {education.map((edu, i) => (
            <div key={i} className="border-l-4 border-blue-600 pl-6 relative">
              <div className="absolute -left-2 top-1 w-4 h-4 bg-blue-600 rounded-full"></div>
              <h3 className="text-xl font-semibold">{edu.level}</h3>
              <p className="text-blue-600 font-medium">{edu.school}</p>
              <span className="text-gray-500 text-sm">{edu.years}</span>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}