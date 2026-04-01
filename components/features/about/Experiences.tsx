"use client";

import { Section } from "@/components/common/Section";

const experiences = [
  {
    period: "2024 – Present",
    role: "Frontend Developer",
    company: "Personal Projects",
    description:
      "Developing modern and responsive web applications using React, Next.js, and Tailwind CSS. Focused on performance optimization, clean UI design, and scalable component architecture.",
  },
  {
    period: "2023 – 2024",
    role: "IT Support Trainee",
    company: "Local Business",
    description:
      "Provided technical support for hardware and software issues, maintained system performance, and assisted users in troubleshooting network and system problems.",
  },
  {
    period: "2022 – Present",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    description:
      "Designed and developed websites for small businesses, focusing on responsive layouts, user experience, and clean code using HTML, CSS, JavaScript, and modern frameworks.",
  },
];

export function Experiences() {
  return (
    <Section className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-6">
        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-12">
          Work Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-3xl p-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent hover:via-cyan-500/40 transition-all duration-500"
            >
              {/* Glow background */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 blur-xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20" />

              {/* CARD */}
              <div className="relative rounded-3xl bg-transparent dark:bg-gray-900 border border-black/10 dark:border-white/10 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start justify-between transition-all duration-500 group-hover:border-transparent group-hover:translate-y-[-4px]">
                
                {/* LEFT */}
                <div className="flex-1">
                  <span className="text-gray-500 dark:text-gray-400 text-sm group-hover:text-gray-600 dark:group-hover:text-gray-300 transition">
                    {item.period}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-semibold text-black dark:text-white mt-2 group-hover:text-cyan-500 transition">
                    {item.role}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mt-1 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition">
                    {item.company}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="flex-1">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed group-hover:text-black dark:group-hover:text-white transition">
                    {item.description}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}