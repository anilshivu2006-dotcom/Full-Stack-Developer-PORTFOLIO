import React from 'react';
import { projectsData } from '../data';
import ProjectCard from '../components/ProjectCard';

const Projects: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-24 px-4 sm:px-6 lg:px-8 pt-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Portfolio</span>
          <h1 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight">Featured Projects</h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            A collection of applications that showcase my technical capabilities and problem-solving skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div 
              key={project.id} 
              className="h-full fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;