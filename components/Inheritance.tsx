
import React, { useState } from 'react';
import { analyzeResource } from '../services/geminiService';
import { GroundedResponse } from '../types';
import { Button } from './common/Button';
import { Input } from './common/Input';
import { Loader } from './common/Loader';
import { Card } from './common/Card';

const Inheritance: React.FC = () => {
  const [resource, setResource] = useState('');
  const [result, setResult] = useState<GroundedResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!resource) {
      setError('Please enter a resource to analyze.');
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const analysis = await analyzeResource(resource);
      setResult(analysis);
    } catch (err) {
      setError('Failed to get analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inheritance" className="py-20 px-4 scroll-mt-16 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">Preserving Our Inheritance</h2>
        <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">Analyze the value and challenges of Nigeria's collective national assets.</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <Card title="✨ Resource & Potential Analysis" titleClassName="text-2xl justify-center">
            <p className="text-slate-600 mb-6 text-center">Input a Nigerian resource (natural, human, or cultural) to understand its current state, potential, and key threats.</p>
             <div className="flex flex-col md:flex-row gap-4">
                <Input value={resource} onChange={e => setResource(e.target.value)} placeholder="e.g., Cocoa Production, Nollywood" />
                <Button onClick={handleAnalyze} disabled={loading} className="md:w-auto">
                    {loading ? <Loader /> : 'Analyze'}
                </Button>
            </div>
            {error && <p className="text-red-600 text-sm mt-2 text-center">{error}</p>}
            {result && (
                <div className="mt-6 p-4 border border-yellow-200 bg-yellow-50 rounded-lg">
                    <h4 className="text-lg font-semibold text-yellow-800 mb-3">Analysis Summary for {resource}:</h4>
                    <div className="text-slate-700 space-y-4 whitespace-pre-wrap">{result.text}</div>
                    {result.sources.length > 0 && <>
                        <h5 className="text-sm font-medium text-yellow-800 mt-4">Sources Referenced:</h5>
                        <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 mt-1">
                            {result.sources.map((s, i) => <li key={i}><a href={s.uri} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.title}</a></li>)}
                        </ul>
                    </>}
                </div>
            )}
        </Card>
      </div>
    </section>
  );
};

export default Inheritance;
