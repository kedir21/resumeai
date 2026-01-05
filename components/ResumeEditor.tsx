
import React, { useState } from 'react';
import { ResumeData, Experience, Education, ATSAnalysis } from '../types.ts';
import { analyzeATS } from '../services/geminiService.ts';

interface ResumeEditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({ data, onChange }) => {
  const [activeTab, setActiveTab] = useState<'personal' | 'experience' | 'education' | 'skills' | 'ats'>('personal');
  const [jobDescription, setJobDescription] = useState('');
  const [atsAnalysis, setAtsAnalysis] = useState<ATSAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const updatePersonalInfo = (field: string, value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalInfo('profileImage', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunATS = async () => {
    if (!jobDescription) return;
    setIsAnalyzing(true);
    const result = await analyzeATS(data, jobDescription);
    setAtsAnalysis(result);
    setIsAnalyzing(false);
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    const newExp = data.experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    onChange({ ...data, experience: newExp });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: ['']
    };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter(e => e.id !== id) });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
      <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar">
        {['personal', 'experience', 'education', 'skills', 'ats'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30' 
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab === 'ats' ? 'ATS Scanner' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {activeTab === 'personal' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800">Personal Information</h3>
            
            <div className="flex items-center gap-6 mb-4">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                  {data.personalInfo.profileImage ? (
                    <img src={data.personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  )}
                </div>
                <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors rounded-full">
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  <span className="opacity-0 group-hover:opacity-100 text-white text-[10px] font-bold uppercase tracking-wider bg-black/40 px-2 py-1 rounded">Change</span>
                </label>
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-500">Upload a professional headshot. Modern templates display this prominently.</p>
                {data.personalInfo.profileImage && (
                  <button onClick={() => updatePersonalInfo('profileImage', '')} className="mt-1 text-xs text-red-500 hover:underline">Remove photo</button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={data.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Email</label>
                <input 
                  type="email" 
                  value={data.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone</label>
                <input 
                  type="text" 
                  value={data.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Professional Summary</label>
              <textarea 
                rows={4}
                value={data.personalInfo.summary}
                onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'ats' && (
          <div className="space-y-6">
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
              <h3 className="text-indigo-900 font-bold flex items-center gap-2 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040L3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622l-.382-3.016z" /></svg>
                ATS Optimization Scanner
              </h3>
              <p className="text-sm text-indigo-700 leading-relaxed">
                Paste the job description below to see how well your resume matches. Our AI will identify missing keywords and suggest improvements.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Job Description</label>
              <textarea 
                rows={6}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the target job description here..."
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm bg-slate-50"
              />
            </div>

            <button 
              onClick={handleRunATS}
              disabled={!jobDescription || isAnalyzing}
              className={`w-full py-3 rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2 ${
                !jobDescription || isAnalyzing ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Analyzing Compatibility...
                </>
              ) : (
                'Run ATS Scan'
              )}
            </button>

            {atsAnalysis && (
              <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl shadow-sm">
                  <div>
                    <h4 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Match Score</h4>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-4xl font-black ${atsAnalysis.score > 70 ? 'text-emerald-500' : 'text-amber-500'}`}>{atsAnalysis.score}</span>
                      <span className="text-slate-400 font-bold">/ 100</span>
                    </div>
                  </div>
                  <div className="w-16 h-16 rounded-full border-4 border-slate-100 flex items-center justify-center relative">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle 
                        cx="32" cy="32" r="28" 
                        fill="none" 
                        stroke={atsAnalysis.score > 70 ? '#10b981' : '#f59e0b'} 
                        strokeWidth="4" 
                        strokeDasharray={`${(atsAnalysis.score / 100) * 176} 176`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <svg className={`w-8 h-8 ${atsAnalysis.score > 70 ? 'text-emerald-500' : 'text-amber-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <h5 className="text-emerald-900 font-bold text-xs uppercase mb-3 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      Matched Keywords
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {atsAnalysis.matchedKeywords.map((kw, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white text-emerald-700 text-[10px] font-bold rounded border border-emerald-200 uppercase tracking-tight">{kw}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                    <h5 className="text-amber-900 font-bold text-xs uppercase mb-3 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      Missing Keywords
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {atsAnalysis.missingKeywords.map((kw, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white text-amber-700 text-[10px] font-bold rounded border border-amber-200 uppercase tracking-tight">{kw}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h5 className="text-slate-800 font-bold text-xs uppercase mb-3">AI Suggestions</h5>
                  <ul className="space-y-2">
                    {atsAnalysis.suggestions.map((s, i) => (
                      <li key={i} className="text-sm text-slate-600 flex gap-2">
                        <span className="text-indigo-500 font-bold leading-none">•</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-800">Work Experience</h3>
              <button 
                onClick={addExperience}
                className="text-sm px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
              >
                + Add Role
              </button>
            </div>
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-4 border rounded-xl space-y-4 relative group">
                <button 
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-red-500"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Company</label>
                    <input 
                      type="text" 
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Position</label>
                    <input 
                      type="text" 
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Location</label>
                    <input 
                      type="text" 
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-4">
             <h3 className="text-lg font-semibold text-slate-800">Skills & Expertise</h3>
             <div className="flex flex-wrap gap-2">
               {data.skills.map((skill, idx) => (
                 <span key={idx} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium flex items-center gap-2">
                   {skill}
                   <button onClick={() => onChange({...data, skills: data.skills.filter((_, i) => i !== idx)})}>
                     <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                   </button>
                 </span>
               ))}
             </div>
             <div className="flex gap-2">
               <input 
                 id="new-skill"
                 type="text"
                 placeholder="Add a skill..."
                 onKeyDown={(e) => {
                   if (e.key === 'Enter') {
                     const input = e.currentTarget;
                     if (input.value) {
                       onChange({...data, skills: [...data.skills, input.value]});
                       input.value = '';
                     }
                   }
                 }}
                 className="flex-1 px-3 py-2 border rounded-lg outline-none"
               />
             </div>
          </div>
        )}

        {activeTab === 'education' && (
           <div className="space-y-6">
             <h3 className="text-lg font-semibold text-slate-800">Education</h3>
             {data.education.map((edu) => (
               <div key={edu.id} className="p-4 border rounded-xl space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">School</label>
                    <input 
                      type="text" 
                      value={edu.school}
                      onChange={(e) => {
                        const newEdu = data.education.map(ed => ed.id === edu.id ? {...ed, school: e.target.value} : ed);
                        onChange({...data, education: newEdu});
                      }}
                      className="w-full px-3 py-2 border rounded-lg outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Degree</label>
                      <input 
                        type="text" 
                        value={edu.degree}
                        onChange={(e) => {
                          const newEdu = data.education.map(ed => ed.id === edu.id ? {...ed, degree: e.target.value} : ed);
                          onChange({...data, education: newEdu});
                        }}
                        className="w-full px-3 py-2 border rounded-lg outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">GPA (Optional)</label>
                      <input 
                        type="text" 
                        value={edu.gpa}
                        onChange={(e) => {
                          const newEdu = data.education.map(ed => ed.id === edu.id ? {...ed, gpa: e.target.value} : ed);
                          onChange({...data, education: newEdu});
                        }}
                        className="w-full px-3 py-2 border rounded-lg outline-none"
                      />
                    </div>
                  </div>
               </div>
             ))}
           </div>
        )}
      </div>
    </div>
  );
};

export default ResumeEditor;
