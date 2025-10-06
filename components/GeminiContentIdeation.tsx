
import React, { useState } from 'react';
import { generateContentIdeas } from '../services/geminiService';

const GeminiContentIdeation: React.FC = () => {
    const [topic, setTopic] = useState<string>('');
    const [platform, setPlatform] = useState<string>('Twitter');
    const [ideas, setIdeas] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!topic.trim()) {
            setError('Please enter a topic.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setIdeas('');

        try {
            const result = await generateContentIdeas(topic, platform);
            setIdeas(result);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <h3 className="text-xl font-semibold text-white mb-4">AI Content Idea Generator</h3>
            <div className="flex flex-col md:flex-row gap-4 mb-4">
                <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter a topic (e.g., 'sustainable fashion')"
                    className="flex-grow bg-slate-700 text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                />
                <select 
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="bg-slate-700 text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                >
                    <option>Twitter</option>
                    <option>LinkedIn</option>
                    <option>Instagram</option>
                    <option>Facebook</option>
                </select>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        'Generate Ideas'
                    )}
                </button>
            </div>
            {error && <p className="text-red-400 mt-2">{error}</p>}
            
            {ideas && (
                <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                    <h4 className="text-lg font-semibold text-white mb-2">Generated Ideas:</h4>
                    <pre className="whitespace-pre-wrap font-sans text-slate-300">{ideas}</pre>
                </div>
            )}
        </div>
    );
};

export default GeminiContentIdeation;
