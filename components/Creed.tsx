import React, { useState, useRef } from 'react';
import { Button } from './common/Button';
import { Card } from './common/Card';
import { Input } from './common/Input';
import { Loader } from './common/Loader';
import PrintableCreed from './PrintableCreed';
import { CREED_TEXT } from '../constants';

const Creed: React.FC = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [loading, setLoading] = useState(false);
    const printableRef = useRef<HTMLDivElement>(null);

    const handleDownload = () => {
        if (!printableRef.current || !firstName || !lastName) {
            alert("Please enter your first and last name to sign the creed.");
            return;
        }

        setLoading(true);

        // @ts-ignore
        html2canvas(printableRef.current, {
            scale: 2, // Higher scale for better quality
            useCORS: true,
            backgroundColor: '#fdfbf5', // Parchment color
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'Nation_Builders_Creed.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
            setLoading(false);
        }).catch(err => {
            console.error("Failed to generate canvas image", err);
            alert("Sorry, there was an error generating your creed image.");
            setLoading(false);
        });
    };

    const formattedDate = new Date().toLocaleDateString('en-NG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <section id="creed" className="py-20 px-4 scroll-mt-16 bg-white">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">The Nation Builder's Creed</h2>
                <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">A personal covenant to build the New Nigeria Tribe.</p>
            </div>
            <div className="max-w-4xl mx-auto">
                <Card className="bg-slate-50 border border-slate-200">
                    <details className="mb-6">
                        <summary className="text-lg font-semibold text-slate-800 cursor-pointer hover:text-green-700">Read the Full Creed</summary>
                        <div className="mt-4 prose prose-slate max-w-none">
                            <p>{CREED_TEXT.p1}</p>
                            <p className="font-semibold">{CREED_TEXT.p2}</p>
                            <p className="font-bold">{CREED_TEXT.p3}</p>
                            <ul>
                                {CREED_TEXT.list.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                            <p>{CREED_TEXT.p4}</p>
                            <p className="font-bold text-center mt-4">{CREED_TEXT.p5}</p>
                        </div>
                    </details>
                    
                    <div className="p-6 bg-white rounded-lg border border-slate-200">
                        <h3 className="text-xl font-bold text-slate-800 text-center mb-4">Sign Your Covenant</h3>
                        <p className="text-center text-slate-600 mb-6">Enter your name to personalize your creed. An artistic, high-quality image will be generated for you to download and share.</p>
                        <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <Input 
                                value={firstName} 
                                onChange={e => setFirstName(e.target.value)} 
                                placeholder="First Name"
                                aria-label="First Name"
                            />
                            <Input 
                                value={lastName} 
                                onChange={e => setLastName(e.target.value)} 
                                placeholder="Last Name"
                                aria-label="Last Name"
                            />
                        </div>
                        <Button onClick={handleDownload} disabled={loading || !firstName || !lastName} fullWidth>
                            {loading ? <Loader /> : 'Sign & Download Your Covenant'}
                        </Button>
                    </div>
                </Card>
            </div>
            
            {/* Hidden component for html2canvas to capture */}
            <div className="absolute -left-[9999px] top-0">
                <PrintableCreed
                    ref={printableRef}
                    firstName={firstName}
                    lastName={lastName}
                    date={formattedDate}
                />
            </div>
        </section>
    );
};

export default Creed;