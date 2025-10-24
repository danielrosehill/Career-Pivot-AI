
import React, { useState, useCallback } from 'react';
import { UploadCloudIcon } from './Icons';

interface ResumeUploaderProps {
  onAnalyze: (resumeText: string) => void;
}

const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onAnalyze }) => {
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setResumeText(text);
        setFileName(file.name);
      };
      reader.readAsText(file);
    }
  }, []);

  const handlePaste = useCallback((event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResumeText(event.target.value);
    setFileName('');
  }, []);
  
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (resumeText.trim()) {
      onAnalyze(resumeText);
    }
  };

  return (
    <div className="w-full max-w-xl p-8 bg-base-200 rounded-2xl shadow-lg animate-fade-in border border-base-300">
      <h2 className="text-2xl font-bold text-center text-text-primary mb-2">Upload Your Resume</h2>
      <p className="text-center text-text-secondary mb-6">Upload a .txt file or paste your resume to begin.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="resume-upload" className="block w-full p-6 border-2 border-dashed border-base-300 rounded-lg cursor-pointer hover:border-brand-primary transition-colors">
            <div className="flex flex-col items-center justify-center">
              <UploadCloudIcon className="w-12 h-12 text-text-secondary mb-2" />
              <p className="text-text-secondary">
                {fileName ? `Selected: ${fileName}` : 'Click to upload a .txt file'}
              </p>
            </div>
            <input id="resume-upload" type="file" className="hidden" accept=".txt" onChange={handleFileChange} />
          </label>
        </div>
        
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-base-300"></div>
          <span className="flex-shrink mx-4 text-text-secondary text-sm">OR</span>
          <div className="flex-grow border-t border-base-300"></div>
        </div>

        <div className="mb-6">
          <textarea
            value={resumeText}
            onChange={handlePaste}
            placeholder="Paste your resume here..."
            className="w-full h-40 p-3 bg-base-300 rounded-lg border border-base-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all text-text-primary resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={!resumeText.trim()}
          className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all disabled:bg-base-300 disabled:cursor-not-allowed disabled:text-text-secondary"
        >
          Ideate My Career
        </button>
      </form>
    </div>
  );
};

export default ResumeUploader;
