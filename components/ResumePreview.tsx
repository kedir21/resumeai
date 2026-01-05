
import React from 'react';
import { ResumeData, TemplateConfig } from '../types.ts';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateConfig;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template }) => {
  const { personalInfo, experience, education, skills } = data;

  // Helper for Profile Image
  const ProfileImage = ({ className = "w-24 h-24 rounded-full" }) => (
    personalInfo.profileImage ? (
      <div className={`${className} overflow-hidden border-2 border-slate-200 shadow-sm shrink-0`}>
        <img src={personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover" />
      </div>
    ) : null
  );

  if (template.id === 'ATS_STANDARD') {
    return (
      <div className="bg-white shadow-2xl w-full aspect-[1/1.41] p-12 overflow-hidden print:shadow-none print:m-0 print:p-8 flex flex-col gap-6" style={{ fontFamily: template.fontFamily }}>
        <div className="border-b-2 pb-4 flex items-center justify-between" style={{ borderColor: template.accentColor }}>
          <div className="flex-1">
            <h1 className="text-4xl font-bold uppercase tracking-tight text-left" style={{ color: template.accentColor }}>{personalInfo.fullName}</h1>
            <div className="text-sm text-slate-600 mt-2 flex flex-wrap gap-x-4">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.phone}</span>
              <span>{personalInfo.location}</span>
            </div>
          </div>
          <ProfileImage className="w-20 h-20 rounded-lg ml-4" />
        </div>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: template.accentColor }}>Professional Summary</h2>
          <p className="text-sm leading-relaxed text-slate-700">{personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-3 border-b pb-1" style={{ color: template.accentColor, borderColor: `${template.accentColor}44` }}>Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-800">{exp.position} | {exp.company}</span>
                  <span className="text-xs font-medium text-slate-500 italic">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc list-outside ml-4 mt-1 text-sm text-slate-600 space-y-1">
                  {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1" style={{ color: template.accentColor, borderColor: `${template.accentColor}44` }}>Skills</h2>
          <p className="text-sm text-slate-700">{skills.join(' • ')}</p>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1" style={{ color: template.accentColor, borderColor: `${template.accentColor}44` }}>Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline mb-2">
              <div className="text-sm">
                <span className="font-bold">{edu.school}</span>, {edu.degree}
              </div>
              <div className="text-xs text-slate-500 italic">{edu.startDate} - {edu.endDate}</div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  if (template.id === 'IVY_LEAGUE') {
    return (
      <div className="bg-white shadow-2xl w-full aspect-[1/1.41] p-16 overflow-hidden print:shadow-none print:m-0 print:p-8 flex flex-col gap-6" style={{ fontFamily: template.fontFamily }}>
        <div className="flex flex-col items-center text-center space-y-3">
          <ProfileImage className="w-24 h-24 rounded-full border-4 border-slate-50" />
          <div className="space-y-1">
            <h1 className="text-4xl font-bold" style={{ color: template.accentColor }}>{personalInfo.fullName}</h1>
            <p className="text-sm italic text-slate-600">{personalInfo.location} • {personalInfo.email} • {personalInfo.phone}</p>
          </div>
        </div>

        <section>
          <h2 className="text-lg font-bold border-b-2 mb-2 uppercase tracking-wide" style={{ borderColor: template.accentColor, color: template.accentColor }}>Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between font-bold">
                <span>{edu.school.toUpperCase()}</span>
                <span>{edu.location}</span>
              </div>
              <div className="flex justify-between italic">
                <span>{edu.degree} {edu.gpa ? `(GPA: ${edu.gpa})` : ''}</span>
                <span>{edu.endDate}</span>
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-lg font-bold border-b-2 mb-2 uppercase tracking-wide" style={{ borderColor: template.accentColor, color: template.accentColor }}>Professional Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold">
                  <span>{exp.company}</span>
                  <span>{exp.location}</span>
                </div>
                <div className="flex justify-between italic text-sm mb-1">
                  <span>{exp.position}</span>
                  <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc ml-5 text-sm space-y-1 text-slate-700">
                  {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (template.id === 'TECH_MINIMAL') {
    return (
      <div className="bg-slate-50 shadow-2xl w-full aspect-[1/1.41] overflow-hidden print:shadow-none print:m-0 flex flex-col" style={{ fontFamily: template.fontFamily }}>
        <div className="bg-slate-900 text-white p-10 flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tighter">&gt; {personalInfo.fullName.toUpperCase()}</h1>
            <div className="flex gap-4 text-[10px] font-bold text-slate-400 opacity-80">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.phone}</span>
              <span>{personalInfo.location}</span>
            </div>
          </div>
          <ProfileImage className="w-20 h-20 border-2 border-indigo-500 p-1 bg-slate-800" />
        </div>
        
        <div className="p-10 flex gap-8 flex-1">
          <div className="w-2/3 space-y-8">
            <section>
              <h2 className="text-xs font-black text-indigo-600 uppercase mb-4 tracking-widest border-l-4 border-indigo-600 pl-3">Experience</h2>
              <div className="space-y-6">
                {experience.map(exp => (
                  <div key={exp.id} className="group">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-sm font-bold text-slate-800">{exp.position}</h3>
                      <span className="text-[10px] text-slate-400 font-bold">{exp.startDate} - {exp.current ? 'NOW' : exp.endDate}</span>
                    </div>
                    <p className="text-xs text-indigo-500 font-bold mb-2">{exp.company}</p>
                    <ul className="space-y-1">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-slate-500 leading-relaxed flex gap-2">
                          <span className="text-indigo-400">#</span> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="w-1/3 space-y-8">
            <section>
              <h2 className="text-xs font-black text-indigo-600 uppercase mb-4 tracking-widest border-l-4 border-indigo-600 pl-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-200 text-slate-700 text-[10px] font-bold rounded">[{s}]</span>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-xs font-black text-indigo-600 uppercase mb-4 tracking-widest border-l-4 border-indigo-600 pl-3">Education</h2>
              {education.map(edu => (
                <div key={edu.id} className="mb-4">
                  <p className="text-xs font-bold text-slate-800">{edu.school}</p>
                  <p className="text-[10px] text-slate-500">{edu.degree}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    );
  }

  if (template.id === 'EXECUTIVE_ELITE') {
    return (
      <div className="bg-white shadow-2xl w-full aspect-[1/1.41] p-12 overflow-hidden print:shadow-none print:m-0 print:p-8 flex flex-col gap-8" style={{ fontFamily: template.fontFamily }}>
        <div className="flex items-start justify-between border-b-4 border-slate-900 pb-8">
          <div className="space-y-4 max-w-[70%]">
            <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-none">{personalInfo.fullName.toUpperCase()}</h1>
            <p className="text-sm text-slate-600 font-medium leading-relaxed italic border-l-2 border-slate-200 pl-4">
              {personalInfo.summary}
            </p>
          </div>
          <div className="flex flex-col items-end gap-4">
            <ProfileImage className="w-32 h-32 rounded-xl grayscale hover:grayscale-0 transition-all duration-500 border-4 border-slate-100" />
            <div className="text-[10px] text-right text-slate-500 font-bold space-y-0.5">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.location}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8 space-y-8">
            <section>
              <h2 className="text-base font-black text-slate-900 uppercase border-b border-slate-900 mb-4 tracking-tighter">Strategic Experience</h2>
              <div className="space-y-8">
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-lg font-bold text-slate-800 tracking-tight">{exp.position}</h3>
                      <span className="text-xs font-bold text-slate-400">{exp.startDate} - {exp.current ? 'PRESENT' : exp.endDate}</span>
                    </div>
                    <p className="text-sm font-black text-slate-500 mb-3">{exp.company.toUpperCase()}</p>
                    <ul className="space-y-2">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-slate-600 leading-snug flex gap-3">
                          <span className="text-slate-900 font-black">/</span> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="col-span-4 space-y-8">
            <section>
              <h2 className="text-base font-black text-slate-900 uppercase border-b border-slate-900 mb-4 tracking-tighter">Core Competencies</h2>
              <ul className="space-y-1">
                {skills.map((s, i) => (
                  <li key={i} className="text-xs font-bold text-slate-600 flex items-center gap-2">
                    <span className="w-1 h-1 bg-slate-900 rounded-full"></span>
                    {s}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-base font-black text-slate-900 uppercase border-b border-slate-900 mb-4 tracking-tighter">Education</h2>
              {education.map(edu => (
                <div key={edu.id} className="mb-4">
                  <p className="text-sm font-bold text-slate-800">{edu.school}</p>
                  <p className="text-xs text-slate-500 font-medium italic">{edu.degree}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    );
  }

  if (template.id === 'CREATIVE_MODERN') {
    return (
      <div className="bg-white shadow-2xl w-full aspect-[1/1.41] overflow-hidden print:shadow-none print:m-0 flex" style={{ fontFamily: template.fontFamily }}>
        {/* Sidebar */}
        <div className="w-1/3 bg-slate-900 text-slate-200 p-8 flex flex-col gap-8">
          <div className="flex flex-col items-center text-center gap-4">
            {personalInfo.profileImage ? (
              <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-indigo-500 shadow-xl rotate-3">
                <img src={personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover -rotate-3 scale-110" />
              </div>
            ) : (
              <div className="w-32 h-32 rounded-2xl bg-white/5 border-2 border-white/10 flex items-center justify-center text-white/10 italic text-[10px]">Photo Placeholder</div>
            )}
            <div className="space-y-1">
              <h1 className="text-2xl font-black text-white leading-none">
                {personalInfo.fullName.split(' ')[0]}<br/>
                {personalInfo.fullName.split(' ').slice(1).join(' ')}
              </h1>
              <p className="text-xs text-indigo-400 font-bold tracking-widest uppercase">Expert Profile</p>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="text-[10px] font-black tracking-widest text-indigo-500 uppercase border-b border-white/10 pb-1">Contact</h2>
            <div className="text-[11px] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-indigo-400">@</div>
                <span className="truncate">{personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-indigo-400">P</div>
                {personalInfo.phone}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-indigo-400">L</div>
                {personalInfo.location}
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-[10px] font-black tracking-widest text-indigo-500 uppercase border-b border-white/10 pb-1">Expertise</h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-white/10 rounded text-[9px] font-bold text-white uppercase">{skill}</span>
              ))}
            </div>
          </section>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-10 flex flex-col gap-8 bg-white">
          <section>
            <h2 className="text-xs font-black tracking-widest text-indigo-600 uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-indigo-600"></span>
              Profile
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              {personalInfo.summary}
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-xs font-black tracking-widest text-indigo-600 uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-indigo-600"></span>
              Experience
            </h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-slate-100">
                  <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-indigo-500"></div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-800 text-sm">{exp.position}</h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{exp.startDate} – {exp.current ? 'Now' : exp.endDate}</span>
                  </div>
                  <p className="text-xs font-bold text-indigo-600 mb-2 uppercase tracking-wide">{exp.company}</p>
                  <ul className="space-y-1.5">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="text-[11px] text-slate-500 leading-relaxed flex gap-2">
                        <span className="text-indigo-300">•</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-black tracking-widest text-indigo-600 uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-indigo-600"></span>
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-slate-800 text-sm">{edu.school}</h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{edu.endDate}</span>
                  </div>
                  <p className="text-xs text-slate-500 italic">{edu.degree}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-2xl w-full aspect-[1/1.41] p-8 flex flex-col justify-center items-center text-slate-400">
      <p>Preview for {template.name} is coming soon...</p>
    </div>
  );
};

export default ResumePreview;
