
import React, { useState, useCallback } from 'react';
import { AppStep } from './types';
import { generateGuide, getActiveProvider } from './services/aiService';
import type { ScreeningGuide } from './services/aiTypes';
import { AIProvider } from './services/aiTypes';
import { CopyIcon, SparklesIcon, ArrowRightIcon, RedoIcon } from './components/icons';
import { GuideDisplay } from './components/GuideDisplay';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.JobTitle);
  const [jobTitle, setJobTitle] = useState('');
  const [details, setDetails] = useState('');
  const [guide, setGuide] = useState<ScreeningGuide | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeProvider = getActiveProvider();

  const getProviderLabel = (provider: AIProvider | null): string => {
    switch (provider) {
      case AIProvider.GEMINI: return 'Google Gemini';
      case AIProvider.OPENAI: return 'OpenAI';
      case AIProvider.ANTHROPIC: return 'Anthropic Claude';
      default: return 'AI';
    }
  };

  const handleJobTitleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (jobTitle.trim()) {
      const promptTemplate = `Provide details for the "${jobTitle}" role:
1) Years of experience required: 
2) Key technical skills (software, methods): 
3) Project types/scale (value, units, structure type): 
4) Must-have qualifications (certifications, degrees): 
5) Any specific concerns to probe (e.g., job hopping, specific project gaps): `;
      setDetails(promptTemplate);
      setStep(AppStep.Details);
    }
  };

  const handleGenerateGuide = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;

    setIsLoading(true);
    setError(null);
    setStep(AppStep.Generating);

    try {
      const generatedGuide = await generateGuide(jobTitle, details);
      setGuide(generatedGuide);
      setStep(AppStep.Guide);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate the guide. Please check your API key and try again.';
      setError(errorMessage);
      setStep(AppStep.Details);
    } finally {
      setIsLoading(false);
    }
  }, [jobTitle, details]);

  const handleStartOver = () => {
    setStep(AppStep.JobTitle);
    setJobTitle('');
    setDetails('');
    setGuide(null);
    setError(null);
    setCopied(false);
  };

  const handleCopyToClipboard = () => {
    if (guide) {
      navigator.clipboard.writeText(JSON.stringify(guide, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };


  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-400 mx-auto"></div>
          <p className="mt-4 text-slate-400">Generating your tailored screening guide...</p>
          <p className="text-sm text-slate-500 mt-2">Using {getProviderLabel(activeProvider)}</p>
        </div>
      );
    }

    switch (step) {
      case AppStep.JobTitle:
        return (
          <form onSubmit={handleJobTitleSubmit} className="space-y-6">
            <h2 className="text-xl font-semibold text-center text-slate-300">Enter a Job Title</h2>
            <p className="text-center text-slate-400">Start by providing the role you're hiring for.</p>
            <div>
              <label htmlFor="jobTitle" className="sr-only">Job Title</label>
              <input
                id="jobTitle"
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Multifamily Superintendent"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                required
              />
            </div>
            <button
              type="submit"
              disabled={!jobTitle.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors"
            >
              Next <ArrowRightIcon />
            </button>
          </form>
        );
      case AppStep.Details:
        return (
          <form onSubmit={handleGenerateGuide} className="space-y-6">
            <h2 className="text-xl font-semibold text-center text-slate-300">Provide Role Details</h2>
            <p className="text-center text-slate-400">Fill in the requirements to tailor the questions.</p>
            <div>
              <label htmlFor="details" className="sr-only">Role Details</label>
              <textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={10}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition font-mono text-sm"
                required
              ></textarea>
            </div>
            {error && <p className="text-red-400 text-center">{error}</p>}
            <button
              type="submit"
              disabled={!details.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors"
            >
              <SparklesIcon /> Generate Guide
            </button>
          </form>
        );
      case AppStep.Guide:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-300">Your Screening Guide is Ready</h2>
              <button onClick={handleCopyToClipboard} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-sm flex items-center gap-2 transition-colors">
                <CopyIcon /> {copied ? 'Copied!' : 'Copy JSON'}
              </button>
            </div>

            {guide && <GuideDisplay guide={guide} />}

            <button
              onClick={handleStartOver}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-600 transition-colors"
            >
              <RedoIcon /> Create Another Guide
            </button>
          </div>
        );
      default:
        return null;
    }
  };


  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 flex items-center justify-center gap-3">
            <SparklesIcon className="text-indigo-400" /> AI Interview Guide Generator
          </h1>
          <p className="text-slate-400 mt-2">For Multifamily Construction Phone Screens</p>
        </header>

        <main className="bg-slate-800/50 p-6 sm:p-8 rounded-xl shadow-2xl border border-slate-700">
          {renderContent()}
        </main>

        <footer className="text-center mt-8 text-sm text-slate-500">
          <p>Powered by {getProviderLabel(activeProvider)}. For recruiting use only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
