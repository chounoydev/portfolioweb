"use client";

import { useState } from "react";
import { PROJECTS } from "@/constants/project";
import { ProjectCard } from "@/components/common/ProjectCard";
import { Section } from "@/components/common/Section";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function ProjectList() {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  const CATEGORIES = ["All", "Websites", "Web App", "Mobile App"];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = filter === "All" || project.category === filter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const currentProjects = filteredProjects.slice(
    startIndex,
    startIndex + projectsPerPage
  );

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Section className="min-h-screen px-6 mt-10 bg-white text-black">
      
      {/* TITLE */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Projects I&apos;ve Built</h1>
        <p className="text-sm text-black mt-2">
          A collection of my projects and works.
        </p>
      </div>

      {/* SEARCH */}
      <div className="flex justify-center mb-8">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-black" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-10 border border-black text-black placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* FILTER */}
      <div className="flex justify-center gap-2 mb-10 flex-wrap">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => {
              setFilter(category);
              setCurrentPage(1);
            }}
            className={`px-4 py-1 rounded border 
              ${
                filter === category
                  ? "bg-black text-white border-black"
                  : "border-black text-black hover:bg-gray-100"
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProjects.length > 0 ? (
          currentProjects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))
        ) : (
          <p className="text-sm text-black py-8 col-span-3 text-center">
            No projects found.
          </p>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-10 flex-wrap">
          
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border border-black text-black disabled:opacity-40"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`px-3 py-1 border 
                ${
                  currentPage === page
                    ? "bg-black text-white border-black"
                    : "border-black text-black hover:bg-gray-100"
                }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border border-black text-black disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </Section>
  );
}