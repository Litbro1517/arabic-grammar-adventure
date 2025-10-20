
import React from 'react';
import { LESSONS_DATA } from '../constants';

interface NavigationTabsProps {
    activeSection: string;
    setActiveSection: (sectionId: string) => void;
}

const NavigationTabs: React.FC<NavigationTabsProps> = ({ activeSection, setActiveSection }) => {
  return (
    <div className="flex justify-center flex-wrap gap-4 p-4 sticky top-0 z-10 bg-white shadow-xl rounded-b-xl border-b-4 border-gray-200">
      {LESSONS_DATA.map((section) => {
        const Icon = section.icon;
        const isActive = activeSection === section.id;
        
        return (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center gap-2 py-3 px-6 rounded-full font-bold text-lg transition duration-300 shadow-lg transform hover:scale-[1.03]
              ${isActive 
                ? `${section.color.split(' ')[0].replace('100', '600')} text-white shadow-xl`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-300'
              }`}
          >
            <Icon className="w-5 h-5" />
            {section.title}
          </button>
        );
      })}
    </div>
  );
};

export default NavigationTabs;
