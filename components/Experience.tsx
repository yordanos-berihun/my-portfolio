
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Career Journey</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div className="relative border-l-2 border-gray-100 ml-4 md:ml-0">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="mb-12 relative pl-10">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-blue-50"></div>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-blue-200 transition-colors">
                <span className="text-sm font-bold text-blue-600 mb-1 block uppercase tracking-wider">{exp.period}</span>
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                  <span className="text-gray-500 font-medium italic">@{exp.company}</span>
                </div>
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start text-gray-600 leading-relaxed">
                      <span className="text-blue-600 mr-3 mt-1.5 text-[8px]"><i className="fa-solid fa-circle"></i></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
