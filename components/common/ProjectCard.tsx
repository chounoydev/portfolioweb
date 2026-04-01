import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

type ProjectCardProps = {
  project: {
    title: string;
    category?: string;
    description: string;
    tags: string[];
    image: string;
    links: {
      demo: string;
      github: string;
    };
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group h-full flex flex-col overflow-hidden rounded-lg border border-black bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      
      {/* IMAGE */}
      <div className="relative aspect-video overflow-hidden border-b border-black">
        <Image
          src={project.image}
          alt={project.title}
          width={600}
          height={400}
          className="w-full h-full object-cover"
        />

        {/* CATEGORY */}
        {project.category && (
          <div className="absolute top-2 right-2 px-2 py-1 text-xs bg-white border border-black text-black rounded">
            {project.category}
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col flex-grow text-black">
        
        {/* TITLE + DESC */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold group-hover:underline">
            {project.title}
          </h3>

          <p className="text-sm text-black line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* TAGS */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 border border-black rounded text-black"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex gap-2 mt-auto pt-4">
          <Button
            size="sm"
            className="flex-1 bg-black text-white hover:bg-gray-800"
            asChild
          >
            <a href={project.links.github} target="_blank">
              <Github className="h-4 w-4 mr-2" />
              GitHub
            </a>
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-black text-black hover:bg-gray-100"
            asChild
          >
            <a href={project.links.demo} target="_blank">
              <ExternalLink className="h-4 w-4 mr-2" />
              Demo
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}