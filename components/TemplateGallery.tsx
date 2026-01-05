
import React from 'react';
import { TEMPLATES } from '../constants.ts';
import { TemplateConfig } from '../types.ts';

interface TemplateGalleryProps {
  currentTemplate: TemplateConfig;
  onSelect: (template: TemplateConfig) => void;
}

const TemplateGallery: React.FC<TemplateGalleryProps> = ({ currentTemplate, onSelect }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-100/50 rounded-xl">
      {TEMPLATES.map((template) => (
        <button
          key={template.id}
          onClick={() => onSelect(template)}
          className={`group flex flex-col p-4 rounded-xl border-2 transition-all bg-white hover:shadow-md ${
            currentTemplate.id === template.id 
              ? 'border-indigo-600 ring-2 ring-indigo-100' 
              : 'border-slate-200 hover:border-indigo-300'
          }`}
        >
          <div 
            className="w-full h-32 rounded-lg mb-3 flex items-center justify-center text-white font-bold text-xs uppercase tracking-tighter"
            style={{ backgroundColor: template.accentColor }}
          >
            {template.name}
          </div>
          <div className="text-left">
            <h4 className="font-bold text-slate-800 text-sm">{template.name}</h4>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-tight">{template.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default TemplateGallery;
