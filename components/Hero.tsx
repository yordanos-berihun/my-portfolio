
import React from 'react';
import { BIO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-50 rounded-full">
            Available for New Opportunities
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900 mb-6">
            Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{BIO.name}</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
            {BIO.tagline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl">
              View My Work
            </a>
            <a href="#about" className="px-8 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl font-bold hover:border-gray-300 transition-all shadow-sm">
              Read My Story
            </a>
          </div>
          <div className="mt-12 flex items-center space-x-6 text-2xl text-gray-400">
            <a href={BIO.socials.github} target="_blank" className="hover:text-blue-600 transition-colors"><i className="fa-brands fa-github"></i></a>
            <a href={BIO.socials.linkedin} target="_blank" className="hover:text-blue-600 transition-colors"><i className="fa-brands fa-linkedin"></i></a>
            <a href={BIO.socials.twitter} target="_blank" className="hover:text-blue-600 transition-colors"><i className="fa-brands fa-twitter"></i></a>
          </div>
        </div>
        <div className="relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://picsum.photos/600/700?grayscale&random=hero" 
              alt="Professional portrait" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 z-0 w-full h-full border-2 border-blue-600 rounded-2xl opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
