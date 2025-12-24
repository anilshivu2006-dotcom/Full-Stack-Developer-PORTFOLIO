import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Database, Laptop, Sparkles, Coffee, Camera } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-50">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-indigo-50 to-transparent"></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-3xl mix-blend-multiply filter animate-float"></div>
        <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-blue-200/40 rounded-full blur-3xl mix-blend-multiply filter animate-float" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative max-w-5xl mx-auto text-center z-10">
          <div className="fade-in-up">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-indigo-100 bg-white/50 backdrop-blur-sm text-indigo-700 text-sm font-semibold tracking-wide shadow-sm mb-8">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
              Open to Opportunities
            </span>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold text-slate-900 tracking-tight mb-8">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient">Anil S</span>
            </h1>
            
            <p className="text-2xl sm:text-3xl text-slate-600 mb-6 font-light">
              Full Stack Developer & Java Enthusiast
            </p>

            <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              Motivated BCA graduate building scalable web applications. 
              Skilled in <span className="font-semibold text-slate-800">HTML, CSS, JavaScript,</span> and <span className="font-semibold text-slate-800">Core Java</span>. 
              Passionate about clean code and creating intuitive user experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-white bg-slate-900 hover:bg-slate-800 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-900/30 hover:-translate-y-1"
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-slate-700 bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                Check Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Highlights */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900">My Expertise</h2>
             <div className="w-16 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-100 hover:bg-white hover:shadow-2xl hover:shadow-indigo-900/5 transition-all duration-300">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Laptop className="h-7 w-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Frontend Development</h3>
              <p className="text-slate-600 leading-relaxed">
                Building responsive web pages using HTML, CSS, and JavaScript with a focus on usability and layout design.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-purple-100 hover:bg-white hover:shadow-2xl hover:shadow-purple-900/5 transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Coffee className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Backend & Java</h3>
              <p className="text-slate-600 leading-relaxed">
                Developing robust logic using Core Java and Object-Oriented Programming (OOP) concepts.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-pink-100 hover:bg-white hover:shadow-2xl hover:shadow-pink-900/5 transition-all duration-300">
              <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Camera className="h-7 w-7 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Creative Eye</h3>
              <p className="text-slate-600 leading-relaxed">
                Passionate about photography and color grading, bringing a visual and artistic perspective to web design.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
