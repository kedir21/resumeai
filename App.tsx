
import React, { useState } from 'react';
import { ResumeData, TemplateConfig } from './types.ts';
import { INITIAL_RESUME_DATA, TEMPLATES } from './constants.ts';
import ResumeEditor from './components/ResumeEditor.tsx';
import ResumePreview from './components/ResumePreview.tsx';
import TemplateGallery from './components/TemplateGallery.tsx';
import { universityTailoring } from './services/geminiService.ts';

const App: React.FC = () => {
  const [data, setData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [template, setTemplate] = useState<TemplateConfig>(TEMPLATES[0]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const runAiOptimization = async () => {
    setIsAiLoading(true);
    setShowAiModal(true);
    try {
      const suggestions = await universityTailoring(data, "Ivy League Universities");
      setAiSuggestions(suggestions);
    } catch (err) {
      setAiSuggestions("Failed to connect to AI service. Please check your API key.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-50 no-print">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
          <h1 className="font-bold text-xl tracking-tight text-slate-800">ElevateAI <span className="text-indigo-600">Resume</span></h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={runAiOptimization}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            AI Advisor
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            Download PDF
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden h-[calc(100vh-4rem)] no-print">
        {/* Left Side: Editor */}
        <div className="w-1/2 flex flex-col p-6 gap-6 overflow-hidden">
          <div className="flex-shrink-0">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Choose Template</h2>
            <TemplateGallery currentTemplate={template} onSelect={setTemplate} />
          </div>
          
          <div className="flex-1 overflow-hidden">
            <ResumeEditor data={data} onChange={setData} />
          </div>
        </div>

        {/* Right Side: Preview */}
        <div className="w-1/2 bg-slate-200/50 p-12 overflow-y-auto flex justify-center">
          <div className="print-area shadow-2xl origin-top scale-[0.85] lg:scale-100">
            <ResumePreview data={data} template={template} />
          </div>
        </div>
      </main>

      {/* Print View Only (Hidden via CSS except when printing) */}
      <div className="hidden print:block print:m-0 print:p-0">
        <ResumePreview data={data} template={template} />
      </div>

      {/* AI Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-6 border-b flex justify-between items-center bg-indigo-600 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.364-6.364l-.707-.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M12 11v4" /></svg>
                </div>
                <h3 className="text-xl font-bold">Ivy League Admission Insights</h3>
              </div>
              <button onClick={() => setShowAiModal(false)} className="hover:bg-white/10 p-1 rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 prose prose-indigo max-w-none">
              {isAiLoading ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-slate-500 font-medium animate-pulse">Gemini is analyzing your credentials...</p>
                </div>
              ) : (
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                  {aiSuggestions}
                </div>
              )}
            </div>

            <div className="p-6 border-t bg-slate-50 flex justify-end">
              <button 
                onClick={() => setShowAiModal(false)}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition"
              >
                Got it, let's optimize
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
