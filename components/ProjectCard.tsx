import React from 'react';
import { Project } from '../types';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 h-full flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <a href={project.githubLink} className="p-2 bg-white/90 backdrop-blur rounded-full text-gray-900 hover:text-blue-600 shadow-lg block">
             <ExternalLink className="w-5 h-5" />
           </a>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
           <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors flex items-center justify-between">
             {project.title}
             <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-blue-600" />
           </h3>
           <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{project.description}</p>
        </div>
        
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span 
                key={tech} 
                className="px-3 py-1 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-semibold rounded-full group-hover:border-blue-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <a 
            href={project.githubLink} 
            className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 hover:text-blue-600 hover:border-blue-300 transition-all"
          >
            <Github className="w-4 h-4 mr-2" />
            View Source Code
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;