import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="gradient-text">Skills</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A snapshot of the technologies and tools I work with on a daily basis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILLS.map((skill) => (
          <div key={skill.name} className="bg-card p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 group">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{skill.icon}</span>
                <h3 className="font-semibold text-lg text-white group-hover:text-primary transition-colors">{skill.name}</h3>
              </div>
              <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">{skill.category}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-primary to-secondary h-2.5 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <div className="flex justify-end mt-2">
              <span className="text-sm text-gray-400">{skill.level}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
