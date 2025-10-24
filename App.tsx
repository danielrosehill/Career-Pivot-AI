
import React, { useState, useCallback } from 'react';
import { AppState, JobSuggestion } from './types';
import { generateJobSuggestions } from './services/geminiService';
import ResumeUploader from './components/ResumeUploader';
import JobCard from './components/JobCard';
import LikedJobs from './components/LikedJobs';
import Loader from './components/Loader';
import { BrainCircuitIcon } from './components/Icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOADING);
  const [jobSuggestions, setJobSuggestions] = useState<JobSuggestion[]>([]);
  const [likedJobs, setLikedJobs] = useState<JobSuggestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleResumeAnalysis = useCallback(async (resumeText: string) => {
    setAppState(AppState.IDEATING);
    setError(null);
    try {
      const suggestions = await generateJobSuggestions(resumeText);
      if (suggestions && suggestions.length > 0) {
        setJobSuggestions(suggestions);
        setCurrentIndex(0);
        setAppState(AppState.RESULTS);
      } else {
        setError('Could not generate job suggestions. The response was empty. Please try again.');
        setAppState(AppState.ERROR);
      }
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred while analyzing your resume. Please check the console for details and try again.');
      setAppState(AppState.ERROR);
    }
  }, []);

  const handleDecision = (job: JobSuggestion, liked: boolean) => {
    if (liked) {
      setLikedJobs(prev => [...prev, job]);
    }
    setCurrentIndex(prev => prev + 1);
  };

  const reset = () => {
    setAppState(AppState.UPLOADING);
    setJobSuggestions([]);
    setLikedJobs([]);
    setCurrentIndex(0);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.UPLOADING:
        return <ResumeUploader onAnalyze={handleResumeAnalysis} />;
      case AppState.IDEATING:
        return <Loader message="Analyzing your resume and ideating career pivots..." />;
      case AppState.RESULTS:
        if (currentIndex < jobSuggestions.length) {
          return (
            <div className="w-full max-w-md mx-auto">
              <JobCard
                job={jobSuggestions[currentIndex]}
                onDecision={(liked) => handleDecision(jobSuggestions[currentIndex], liked)}
              />
              <div className="text-center text-sm text-text-secondary mt-4">
                Suggestion {currentIndex + 1} of {jobSuggestions.length}
              </div>
            </div>
          );
        } else {
          return (
            <div className="text-center animate-fade-in">
              <h2 className="text-2xl font-bold mb-4">You've seen all suggestions!</h2>
              <p className="text-text-secondary mb-6">You can now review your liked jobs or start a new session.</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setAppState(AppState.VIEW_LIKED)}
                  className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
                >
                  View Liked Jobs ({likedJobs.length})
                </button>
                <button
                  onClick={reset}
                  className="bg-base-300 text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
                >
                  Start Over
                </button>
              </div>
            </div>
          );
        }
      case AppState.VIEW_LIKED:
        return <LikedJobs jobs={likedJobs} onBack={() => setAppState(AppState.RESULTS)} onReset={reset} />;
      case AppState.ERROR:
        return (
          <div className="text-center animate-fade-in">
            <h2 className="text-2xl font-bold text-red-500 mb-4">Analysis Failed</h2>
            <p className="text-text-secondary mb-6 max-w-prose mx-auto">{error}</p>
            <button
              onClick={reset}
              className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Try Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <header className="absolute top-0 left-0 w-full p-4 flex justify-center">
         <div className="flex items-center gap-3 text-2xl font-bold text-text-primary">
            <BrainCircuitIcon className="w-8 h-8 text-brand-primary" />
            <h1>Career Pivot AI</h1>
          </div>
      </header>
      <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
