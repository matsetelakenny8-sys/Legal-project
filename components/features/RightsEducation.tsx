
import React from 'react';
import Card from '../ui/Card';

const articles = [
  {
    title: 'Understanding Your Employment Rights',
    summary: 'Learn about the Basic Conditions of Employment Act, unfair dismissal, and your rights as an employee in South Africa.',
    category: 'Employment Law',
  },
  {
    title: 'Consumer Protection Act (CPA)',
    summary: 'Know your rights when purchasing goods and services. Understand warranties, returns, and how to handle defective products.',
    category: 'Consumer Rights',
  },
  {
    title: 'The Rental Housing Act',
    summary: 'A guide for both tenants and landlords. Learn about lease agreements, deposits, inspections, and eviction procedures.',
    category: 'Property Law',
  },
  {
    title: 'Your Rights When Interacting with Police',
    summary: 'Understand your constitutional rights during a stop, search, or arrest. Know what to say and what not to say.',
    category: 'Constitutional Rights',
  },
  {
    title: 'Marriage and Divorce in South Africa',
    summary: 'An overview of different marriage contracts, the divorce process, and the division of assets.',
    category: 'Family Law',
  },
  {
    title: 'What is a Protection Order?',
    summary: 'Learn how to apply for a protection order against domestic violence and harassment and what it entails.',
    category: 'Personal Safety',
  },
];

const RightsEducation: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Know Your Rights</h2>
        <p className="mt-4 text-lg text-gray-600">
          Empower yourself with knowledge about your fundamental legal rights in South Africa.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
            <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full self-start mb-3">{article.category}</span>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{article.title}</h3>
            <p className="text-gray-600 text-sm flex-grow">{article.summary}</p>
            <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold mt-4 self-end" onClick={(e) => e.preventDefault()}>
              Read More &rarr;
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RightsEducation;
