
import React, { useState } from 'react';
import { generatePortionBlueprint, generateAdvocacyDraft } from '../services/geminiService';
import { PortionBlueprint, GroundedResponse } from '../types';
import { Button } from './common/Button';
import { Input } from './common/Input';
import { Loader } from './common/Loader';
import { Card } from './common/Card';

const AIGeneratorCard: React.FC<{
    title: string;
    description: string;
    children: React.ReactNode;
}> = ({ title, description, children }) => (
    <Card title={title} titleClassName="text-2xl justify-center flex items-center gap-2">
        <p className="text-slate-600 mb-6 text-center">{description}</p>
        {children}
    </Card>
);

const Role: React.FC = () => {
    const [profession, setProfession] = useState('');
    const [portionResult, setPortionResult] = useState<PortionBlueprint | null>(null);
    const [portionLoading, setPortionLoading] = useState(false);
    const [portionError, setPortionError] = useState('');

    const [issue, setIssue] = useState('');
    const [goal, setGoal] = useState('');
    const [advocacyResult, setAdvocacyResult] = useState<GroundedResponse | null>(null);
    const [advocacyLoading, setAdvocacyLoading] = useState(false);
    const [advocacyError, setAdvocacyError] = useState('');

    const handlePortionSubmit = async () => {
        if (!profession) {
            setPortionError('Please enter your profession or role.');
            return;
        }
        setPortionLoading(true);
        setPortionError('');
        setPortionResult(null);
        try {
            const result = await generatePortionBlueprint(profession);
            setPortionResult(result);
        } catch (err) {
            setPortionError('Failed to generate blueprint. Please try again.');
        } finally {
            setPortionLoading(false);
        }
    };
    
    const handleAdvocacySubmit = async () => {
        if (!issue || !goal) {
            setAdvocacyError('Please describe the issue and your goal.');
            return;
        }
        setAdvocacyLoading(true);
        setAdvocacyError('');
        setAdvocacyResult(null);
        try {
            const result = await generateAdvocacyDraft(issue, goal);
            setAdvocacyResult(result);
        } catch (err) {
            setAdvocacyError('Failed to generate draft. Please try again.');
        } finally {
            setAdvocacyLoading(false);
        }
    };

    return (
        <section id="role" className="py-20 px-4 scroll-mt-16 bg-slate-100">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">Activate Your Stake in Nigeria</h2>
                <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">Translate principles into powerful personal and collective action.</p>
            </div>
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
                <AIGeneratorCard
                    title="✨ Your Portion Blueprint"
                    description="Enter your profession to get 3-5 concrete, integrity-focused actions for nation-building, tailored to your unique role."
                >
                    <div className="flex flex-col md:flex-row gap-4">
                        <Input value={profession} onChange={e => setProfession(e.target.value)} placeholder="e.g., Software Engineer, Teacher" />
                        <Button onClick={handlePortionSubmit} disabled={portionLoading} className="md:w-auto">
                            {portionLoading ? <Loader /> : 'Generate'}
                        </Button>
                    </div>
                    {portionError && <p className="text-red-600 text-sm mt-2 text-center">{portionError}</p>}
                    {portionResult && (
                        <div className="mt-6 p-4 border border-green-200 bg-green-50 rounded-lg">
                            <h4 className="text-lg font-semibold text-green-800 mb-3">Your Blueprint:</h4>
                            <ul className="list-disc list-inside space-y-2 text-slate-700">
                                {portionResult.steps.map((step, i) => <li key={i}>{step}</li>)}
                            </ul>
                        </div>
                    )}
                </AIGeneratorCard>

                <AIGeneratorCard
                    title="✨ Draft Your Advocacy Letter"
                    description="Use your Right to demand change. Input a local issue to generate a professional, grounded advocacy draft."
                >
                     <div className="space-y-4">
                        <Input value={issue} onChange={e => setIssue(e.target.value)} placeholder="Local Issue (e.g., Poor road in Surulere)" />
                        <Input value={goal} onChange={e => setGoal(e.target.value)} placeholder="Target/Goal (e.g., Letter to LGA Chairman)" />
                        <Button onClick={handleAdvocacySubmit} disabled={advocacyLoading} fullWidth>
                            {advocacyLoading ? <Loader /> : 'Generate Draft'}
                        </Button>
                    </div>
                    {advocacyError && <p className="text-red-600 text-sm mt-2 text-center">{advocacyError}</p>}
                    {advocacyResult && (
                         <div className="mt-6 p-4 border border-blue-200 bg-blue-50 rounded-lg">
                            <h4 className="text-lg font-semibold text-blue-800 mb-3">Generated Draft:</h4>
                            <div className="whitespace-pre-wrap text-slate-700 p-3 bg-white rounded-lg border border-blue-100">{advocacyResult.text}</div>
                             {advocacyResult.sources.length > 0 && <>
                                <h5 className="text-sm font-medium text-blue-800 mt-4">Sources Used:</h5>
                                <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 mt-1">
                                    {advocacyResult.sources.map((s, i) => <li key={i}><a href={s.uri} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.title}</a></li>)}
                                </ul>
                             </>}
                        </div>
                    )}
                </AIGeneratorCard>
            </div>
        </section>
    );
};

export default Role;
