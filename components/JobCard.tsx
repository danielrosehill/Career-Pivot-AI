
import React, { useState } from 'react';
import type { JobSuggestion } from '../types';
import { ThumbsUpIcon, ThumbsDownIcon, BriefcaseIcon, DollarSignIcon, UsersIcon, SearchIcon, AwardIcon, LightbulbIcon, TrendingUpIcon, KeyIcon } from './Icons';

interface JobCardProps {
  job: JobSuggestion;
  onDecision: (liked: boolean) => void;
}

const DetailSection: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start gap-4">
        <div className="mt-1 text-brand-primary">{icon}</div>
        <div className="flex-1">
            <h3 className="font-semibold text-text-primary">{title}</h3>
            {children}
        </div>
    </div>
);

const JobCard: React.FC<JobCardProps> = ({ job, onDecision }) => {
    const [animation, setAnimation] = useState('');

    const handleDecision = (liked: boolean) => {
        setAnimation(liked ? 'animate-swipe-out-right' : 'animate-swipe-out-left');
        setTimeout(() => {
            onDecision(liked);
        }, 500); // Match animation duration
    };

    if (!job) return null;

    return (
        <div className={`bg-base-200 rounded-2xl shadow-lg p-6 border border-base-300 transition-transform duration-500 w-full ${animation}`}>
            <div className="space-y-6">
                <header className="text-center border-b border-base-300 pb-4">
                    <h2 className="text-2xl font-bold text-brand-primary">{job.jobTitle}</h2>
                </header>

                <DetailSection icon={<DollarSignIcon />} title="Salary Range">
                    <p className="text-text-secondary">{job.salaryRange}</p>
                </DetailSection>

                <DetailSection icon={<LightbulbIcon />} title="Why It's a Great Fit">
                    <p className="text-text-secondary">{job.analysis}</p>
                </DetailSection>

                <DetailSection icon={<TrendingUpIcon />} title="Market Demand">
                    <p className="text-text-secondary">{job.demand}</p>
                </DetailSection>
                
                <DetailSection icon={<UsersIcon />} title="Who's Hiring">
                    <div className="flex flex-wrap gap-2 mt-1">
                        {job.whoHires.map((company, index) => (
                            <span key={index} className="bg-base-300 text-text-secondary text-xs font-medium px-2.5 py-1 rounded-full">{company}</span>
                        ))}
                    </div>
                </DetailSection>

                <DetailSection icon={<BriefcaseIcon />} title="Knowledge Gaps & Upskilling">
                     <ul className="list-disc list-inside text-text-secondary space-y-1 mt-1">
                        {job.knowledgeGaps.map((gap, index) => <li key={index}>{gap}</li>)}
                    </ul>
                </DetailSection>

                <DetailSection icon={<AwardIcon />} title="Suggested Certifications">
                    <div className="flex flex-wrap gap-2 mt-1">
                         {job.certifications.length > 0 ? job.certifications.map((cert, index) => (
                            <span key={index} className="bg-brand-secondary/20 text-brand-secondary text-xs font-medium px-2.5 py-1 rounded-full">{cert}</span>
                        )) : <p className="text-text-secondary text-sm">None specified</p>}
                    </div>
                </DetailSection>
                
                <DetailSection icon={<KeyIcon />} title="Search Keywords">
                    <div className="flex flex-wrap gap-2 mt-1">
                        {job.keywords.map((keyword, index) => (
                            <span key={index} className="bg-base-300 text-text-secondary text-xs font-medium px-2.5 py-1 rounded-full">{keyword}</span>
                        ))}
                    </div>
                </DetailSection>

            </div>
            
            <div className="mt-8 flex justify-around gap-4">
                <button 
                    onClick={() => handleDecision(false)}
                    className="flex-1 flex justify-center items-center gap-2 bg-red-500/20 text-red-400 font-bold py-3 px-4 rounded-lg hover:bg-red-500/30 transition-colors"
                    aria-label="Dislike"
                >
                    <ThumbsDownIcon />
                </button>
                <button 
                    onClick={() => handleDecision(true)}
                    className="flex-1 flex justify-center items-center gap-2 bg-green-500/20 text-green-400 font-bold py-3 px-4 rounded-lg hover:bg-green-500/30 transition-colors"
                    aria-label="Like"
                >
                    <ThumbsUpIcon />
                </button>
            </div>
        </div>
    );
};

export default JobCard;
