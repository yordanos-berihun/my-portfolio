
import React from 'react';
import { BIO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Let's Build Something <span className="text-blue-500 underline decoration-indigo-500">Legendary</span> Together.</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-lg">
              Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-gray-800 flex items-center justify-center mr-6 group-hover:bg-blue-600 transition-all duration-300">
                  <i className="fa-solid fa-envelope text-xl"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-xl font-bold">{BIO.email}</p>
                </div>
              </div>
              
              <div className="flex items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-gray-800 flex items-center justify-center mr-6 group-hover:bg-blue-600 transition-all duration-300">
                  <i className="fa-solid fa-location-dot text-xl"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-xl font-bold">{BIO.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-gray-800">
              <p className="text-sm text-gray-500 mb-6 uppercase tracking-[0.2em] font-bold">Find Me Online</p>
              <div className="flex space-x-6">
                {Object.entries(BIO.socials).map(([platform, url]) => (
                  <a key={platform} href={url} target="_blank" className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:-translate-y-1 transition-all">
                    <i className={`fa-brands fa-${platform} text-xl`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-10 rounded-3xl border border-gray-700 shadow-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                  <input type="text" className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                  <input type="email" className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Subject</label>
                <input type="text" className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Project Inquiry" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                <textarea rows={5} className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
