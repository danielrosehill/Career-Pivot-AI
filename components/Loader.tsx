
import React from 'react';
import { BrainCircuitIcon } from './Icons';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 animate-fade-in">
      <BrainCircuitIcon className="w-16 h-16 text-brand-primary animate-pulse" />
      <p className="mt-4 text-lg text-text-secondary">{message}</p>
    </div>
  );
};

export default Loader;
