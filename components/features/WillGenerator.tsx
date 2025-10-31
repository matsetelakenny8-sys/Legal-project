
import React, { useState } from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import { generateWill } from '../../services/geminiService';

const WillGenerator: React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        idNumber: '',
        address: '',
        executorName: '',
        executorId: '',
        bequests: '',
        residueBeneficiary: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [generatedWill, setGeneratedWill] = useState('');
    const [error, setError] = useState('');

    const marked: any = (window as any).marked;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        setGeneratedWill('');

        try {
            const result = await generateWill(formData);
            setGeneratedWill(result);
        } catch (err) {
            setError('Failed to generate will. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedWill).then(() => {
            alert('Will copied to clipboard!');
        }, (err) => {
            console.error('Could not copy text: ', err);
            alert('Failed to copy will.');
        });
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">Will Generator</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <h3 className="text-xl font-semibold mb-4">Your Details</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input id="fullName" label="Full Name" value={formData.fullName} onChange={handleInputChange} required />
                        <Input id="idNumber" label="SA ID Number" value={formData.idNumber} onChange={handleInputChange} required />
                        <Input id="address" label="Full Address" value={formData.address} onChange={handleInputChange} required />
                        
                        <h3 className="text-xl font-semibold pt-4 mb-4 border-t">Executor Details</h3>
                        <Input id="executorName" label="Executor Full Name" value={formData.executorName} onChange={handleInputChange} required />
                        <Input id="executorId" label="Executor ID Number" value={formData.executorId} onChange={handleInputChange} required />
                        
                        <h3 className="text-xl font-semibold pt-4 mb-4 border-t">Beneficiaries</h3>
                         <div>
                            <label htmlFor="bequests" className="block text-sm font-medium text-gray-700 mb-1">Specific Bequests</label>
                            <textarea
                                id="bequests"
                                rows={4}
                                className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="e.g., 'I leave my 2021 Toyota Hilux to my son, John Doe. I leave my property at 123 Main St to my daughter, Jane Doe.'"
                                value={formData.bequests}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <Input id="residueBeneficiary" label="Residue of Estate Beneficiary" placeholder="Who gets everything else?" value={formData.residueBeneficiary} onChange={handleInputChange} required />


                        <Button type="submit" isLoading={isLoading} className="w-full">
                            Generate Will
                        </Button>
                    </form>
                </Card>

                <div className="space-y-4">
                    <Card>
                        <h3 className="text-xl font-semibold mb-2">Generated Will</h3>
                        {isLoading && <Spinner text="Generating your will..." />}
                        {error && <p className="text-red-500">{error}</p>}
                        {generatedWill && (
                            <div>
                                <div 
                                    className="prose max-w-none bg-gray-50 p-4 rounded-md h-96 overflow-y-auto border"
                                    dangerouslySetInnerHTML={{ __html: marked.parse(generatedWill) }}
                                ></div>
                                <Button onClick={copyToClipboard} className="w-full mt-4" variant="secondary">
                                    Copy to Clipboard
                                </Button>
                            </div>
                        )}
                        {!isLoading && !generatedWill && <p className="text-gray-500">Your generated will document will appear here after you fill out the form and click "Generate Will".</p>}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default WillGenerator;
