
import React, { useState, useCallback } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import { AnalysisType } from '../../types';
import { summarizeDocument, detectFraud } from '../../services/geminiService';

const DocumentAnalyzer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AnalysisType>(AnalysisType.SUMMARIZE);
  const [documentText, setDocumentText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
    
  // Use 'any' type for the marked global object from CDN
  const marked: any = (window as any).marked;

  const handleAnalyze = useCallback(async () => {
    if (!documentText.trim()) {
      setError('Please enter or paste the document text.');
      return;
    }
    setError('');
    setIsLoading(true);
    setResult('');

    try {
      let analysisResult;
      if (activeTab === AnalysisType.SUMMARIZE) {
        analysisResult = await summarizeDocument(documentText);
      } else {
        analysisResult = await detectFraud(documentText);
      }
      setResult(analysisResult);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [documentText, activeTab]);

  const renderResult = () => {
    if (isLoading) {
      return <Spinner text={`Analyzing document... This may take a moment.`} />;
    }
    if (error) {
      return <div className="text-red-500 p-4 bg-red-50 rounded-md">{error}</div>;
    }
    if (result) {
      return (
        <Card className="mt-6 bg-gray-50">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Analysis Result</h3>
          <div 
             className="prose max-w-none prose-p:text-gray-700 prose-headings:text-gray-800"
             dangerouslySetInnerHTML={{ __html: marked.parse(result) }}
           ></div>
        </Card>
      );
    }
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">Document Analyzer</h2>
      <Card>
        <div className="flex border-b mb-6">
          {(Object.values(AnalysisType)).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-sm font-medium transition-colors ${
                activeTab === tab 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div>
          <label htmlFor="document-text" className="block text-sm font-medium text-gray-700 mb-2">
            Paste your document text below
          </label>
          <textarea
            id="document-text"
            rows={15}
            className="block w-full p-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Paste the full text of your legal document here..."
            value={documentText}
            onChange={(e) => setDocumentText(e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-2">Note: File upload is for demonstration. Please paste text to analyze.</p>
        </div>

        <div className="mt-6 text-right">
          <Button onClick={handleAnalyze} isLoading={isLoading}>
            Analyze Document
          </Button>
        </div>
      </Card>
      <div className="mt-8">
        {renderResult()}
      </div>
    </div>
  );
};

export default DocumentAnalyzer;
