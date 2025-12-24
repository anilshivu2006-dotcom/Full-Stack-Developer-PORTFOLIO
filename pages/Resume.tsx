import React from 'react';
import { skillsData, educationData, experienceData } from '../data';
import { Download, BookOpen, Briefcase, Award, Code2, Database, Terminal, User } from 'lucide-react';

const Resume: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 pt-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header / Career Objective */}
        <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl shadow-indigo-900/20 mb-12 fade-in-up">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Anil S</h1>
              <p className="text-indigo-200 text-lg md:text-xl font-medium mb-6">Full Stack Developer • Fresher</p>
              <div className="max-w-2xl text-slate-300 leading-relaxed">
                Motivated BCA graduate seeking an entry-level Full Stack Developer role. Skilled in HTML, CSS, JavaScript, and Core Java. Eager to learn modern frameworks and contribute to scalable applications.
              </div>
            </div>
            <button 
              className="shrink-0 inline-flex items-center px-6 py-3 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
              onClick={() => alert("Resume download started...")}
            >
              <Download className="mr-2 h-5 w-5" />
              Download PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12 fade-in-up delay-100">
            
            {/* Experience */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Work Experience</h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
                {experienceData.map((exp, index) => (
                  <div key={index} className="relative border-l-2 border-indigo-100 pl-6 pb-2 last:pb-0">
                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-white bg-indigo-600"></div>
                    <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-indigo-600 font-medium text-sm mb-3">{exp.company} • {exp.duration}</p>
                    <p className="text-slate-600 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Education</h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-8">
                {educationData.map((edu, index) => (
                  <div key={index} className="group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">{edu.degree}</h3>
                      <span className="text-sm font-semibold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">{edu.year}</span>
                    </div>
                    <div className="text-slate-700 font-medium mb-1">{edu.institution}</div>
                    <p className="text-slate-500 text-sm">{edu.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8 fade-in-up delay-200">
            
            {/* Technical Skills */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-6 text-slate-900">
                <Award className="h-5 w-5 text-pink-500" />
                <h3 className="font-bold text-lg">Technical Skills</h3>
              </div>
              <div className="space-y-6">
                {skillsData.map((cat) => (
                  <div key={cat.category}>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">{cat.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Details Small */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
              <div className="flex items-center gap-2 mb-4">
                <User className="h-5 w-5" />
                <h3 className="font-bold text-lg">Personal Info</h3>
              </div>
              <div className="space-y-3 text-sm opacity-90">
                <p><strong>Mobile:</strong> 6363190834</p>
                <p><strong>Location:</strong> Bangalore, India</p>
                <p className="break-all"><strong>Email:</strong> anilshivu2006@gmail.com</p>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default Resume;
