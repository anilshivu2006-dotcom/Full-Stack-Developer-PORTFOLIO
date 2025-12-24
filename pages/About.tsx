import React from 'react';
import { Camera, Gamepad2, Palette } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 pt-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20 fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">About Me</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A motivated BCA graduate eager to contribute to scalable applications and learn modern frameworks.
          </p>
        </div>

        {/* Bio Section */}
        <div className="glass-card rounded-3xl p-8 md:p-12 mb-12 fade-in-up delay-100">
          <div className="prose prose-lg text-slate-600 max-w-none">
            <p className="mb-6">
              Hello! I'm <strong>Anil S</strong>, from Bangalore, India. I recently graduated with a 
              <strong> Bachelor of Computer Applications (BCA)</strong> from KLE Society’s Degree College.
            </p>
            <p className="mb-6">
              My journey into technology started with a fascination for how software impacts daily life. 
              During my academic career, I focused on building a strong foundation in 
              <strong> Web Development</strong> and <strong>Software Engineering</strong>. I have hands-on experience building responsive web pages and implementing OOP concepts in Java.
            </p>
            <p>
              Currently, I am seeking an entry-level Full Stack Developer role where I can apply my skills in 
              <strong> HTML, CSS, JavaScript, and Core Java</strong> while continuing to learn and grow in a professional environment.
            </p>
          </div>
        </div>

        {/* Hobbies Section - Based on Resume */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-in-up delay-200">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all text-center group">
            <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-600 transition-colors">
              <Camera className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Photography</h3>
            <p className="text-sm text-slate-500">Capturing moments and perspectives.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all text-center group">
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition-colors">
              <Palette className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Color Grading</h3>
            <p className="text-sm text-slate-500">Enhancing visuals through color theory.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all text-center group">
            <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-600 transition-colors">
              <Gamepad2 className="w-6 h-6 text-pink-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Mobile Gaming</h3>
            <p className="text-sm text-slate-500">Strategic thinking and reflexes.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
