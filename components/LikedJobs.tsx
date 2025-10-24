
import React from 'react';
import type { JobSuggestion } from '../types';
import { BriefcaseIcon, DollarSignIcon } from './Icons';

interface LikedJobsProps {
  jobs: JobSuggestion[];
  onBack: () => void;
  onReset: () => void;
}

const LikedJobs: React.FC<LikedJobsProps> = ({ jobs, onBack, onReset }) => {
  return (
    <div className="w-full max-w-4xl p-8 bg-base-200 rounded-2xl shadow-lg animate-fade-in border border-base-300">
      <h2 className="text-3xl font-bold text-center text-text-primary mb-6">Your Liked Career Paths</h2>
      
      {jobs.length === 0 ? (
        <p className="text-center text-text-secondary">You haven't liked any jobs yet. Go back and explore some suggestions!</p>
      ) : (
        <div className="space-y-4">
          {jobs.map((job, index) => (
            <div key={index} className="bg-base-300 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-brand-primary">{job.jobTitle}</h3>
              <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                      <DollarSignIcon className="w-4 h-4" />
                      <span>{job.salaryRange}</span>
                  </div>
              </div>
               <p className="text-sm text-text-secondary mt-2">{job.analysis}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={onBack}
          className="bg-base-300 text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          Back to Suggestions
        </button>
         <button
          onClick={onReset}
          className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          Start New Session
        </button>
      </div>
    </div>
  );
};

export default LikedJobs;
