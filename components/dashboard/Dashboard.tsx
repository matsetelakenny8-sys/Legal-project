import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { User } from '../../types';

type View = 'dashboard' | 'analyzer' | 'will' | 'education' | 'sassa';

interface DashboardProps {
  setView: (view: View) => void;
  user: User | null;
  openAuthModal: () => void;
}

const FeatureCard: React.FC<{
  // Fix: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
  title: string;
  description: string;
  onClick: () => void;
  disabled?: boolean;
}> = ({ icon, title, description, onClick, disabled = false }) => (
  <Card className={`flex flex-col text-center items-center transition-all duration-300 ${disabled ? 'bg-gray-100 opacity-60' : 'hover:shadow-xl hover:-translate-y-1'}`}>
    <div className="bg-blue-100 text-blue-600 rounded-full p-4 mb-4">{icon}</div>
    <h3 className="text-lg font-semibold mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600 text-sm flex-grow">{description}</p>
    <Button onClick={onClick} className="mt-6 w-full" disabled={disabled}>
      {disabled ? 'Login to Use' : 'Get Started'}
    </Button>
  </Card>
);

const Dashboard: React.FC<DashboardProps> = ({ setView, user, openAuthModal }) => {
  const features = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      title: 'Document Analyzer',
      description: 'Upload a document to get a simple summary or check for fraudulent clauses.',
      view: 'analyzer' as View,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>,
      title: 'Will Generator',
      description: 'Create a legally valid digital will in a few simple steps to protect your loved ones.',
      view: 'will' as View,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18M5.47 5.47a9 9 0 0113.06 0m-13.06 13.06a9 9 0 0113.06 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: 'SASSA Loan Assistant',
      description: 'Get clear answers on eligibility and repayment terms for SASSA loans.',
      view: 'sassa' as View,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M8 12l4-2.222 4 2.222" /></svg>,
      title: 'Legal Rights Education',
      description: 'Browse articles and guides to understand your fundamental legal rights in South Africa.',
      view: 'education' as View,
    },
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Empowering You with Legal Knowledge</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Simplify complex legal documents, protect your assets, and understand your rights with our AI-powered tools.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            {...feature}
            onClick={() => (user ? setView(feature.view) : openAuthModal())}
            disabled={!user && (feature.view === 'analyzer' || feature.view === 'will')}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
