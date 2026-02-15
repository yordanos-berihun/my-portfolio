
import React from 'react';
import { BIO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Person Behind the Code</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>{BIO.about}</p>
              <p>
                My philosophy revolves around the concept of "Empathy in Engineering"—building tools that prioritize the user's needs while maintaining a rock-solid codebase.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-3xl font-bold text-blue-600 mb-1">8+</h4>
                <p className="text-sm font-medium text-gray-500">Years Experience</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-3xl font-bold text-blue-600 mb-1">50+</h4>
                <p className="text-sm font-medium text-gray-500">Projects Completed</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-3xl font-bold text-blue-600 mb-1">10+</h4>
                <p className="text-sm font-medium text-gray-500">Open Source Contribs</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-3xl font-bold text-blue-600 mb-1">200k+</h4>
                <p className="text-sm font-medium text-gray-500">Lines of Code</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
