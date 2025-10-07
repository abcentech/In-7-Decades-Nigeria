import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, TooltipProps } from 'recharts';
import { skData, sgData, myData, inData, cnData } from '../constants';
import { Card } from './common/Card';
import { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';

type Country = 'sk' | 'sg' | 'my' | 'in' | 'cn';

const CountryButton: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, isActive, onClick }) => {
    const activeClasses = 'bg-slate-700 text-white';
    const inactiveClasses = 'bg-white text-slate-800 hover:bg-slate-100';
    return (
        <button
            type="button"
            onClick={onClick}
            className={`px-4 py-2 text-sm font-medium border border-slate-300 first:rounded-l-lg last:rounded-r-lg focus:z-10 focus:ring-2 focus:ring-yellow-500 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {label}
        </button>
    );
};

// Custom Tooltip Components for Richer Data Display
const GdpTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value as number;
    return (
      <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-lg text-sm">
        <p className="font-bold text-slate-800 mb-1">{`Year: ${label}`}</p>
        <p className="text-blue-600">{`${payload[0].name}: $${value.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

const CpiTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value as number;
    return (
      <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-lg text-sm">
        <p className="font-bold text-slate-800 mb-1">{`Year: ${label}`}</p>
        <p className="text-green-700 font-semibold">{`CPI Score: ${value} / 100`}</p>
        <p className="text-xs text-slate-500 mt-1">(Higher score is better)</p>
      </div>
    );
  }
  return null;
};

const MvaTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value as number;
    return (
      <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-lg text-sm">
        <p className="font-bold text-slate-800 mb-1">{`Year: ${label}`}</p>
        <p className="text-yellow-700">{`Manufacturing Value: ${value}% of GDP`}</p>
      </div>
    );
  }
  return null;
};

const ItTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value as number;
    return (
      <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-lg text-sm">
        <p className="font-bold text-slate-800 mb-1">{`Year: ${label}`}</p>
        <p className="text-indigo-600">{`IT Exports: $${value.toLocaleString()} Billion`}</p>
      </div>
    );
  }
  return null;
};

const PovertyTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value as number;
    return (
      <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-lg text-sm">
        <p className="font-bold text-slate-800 mb-1">{`Year: ${label}`}</p>
        <p className="text-red-600">{`Extreme Poverty Rate: ${value}%`}</p>
      </div>
    );
  }
  return null;
};


const Blueprints: React.FC = () => {
    const [activeCountry, setActiveCountry] = useState<Country>('sk');

    const renderContent = () => {
        switch(activeCountry) {
            case 'sk':
                return (
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <Card title="South Korea: The Miracle on the Han River">
                             <p className="text-slate-600 mb-4">In the 1960s, South Korea was an impoverished, agrarian nation. Through strategic planning and national will, it transformed into a global economic powerhouse.</p>
                             <p className="text-yellow-700 font-semibold">Adaptable Lesson for Nigeria:</p>
                             <p className="text-sm text-slate-500">Pivot from a resource-exporting economy to a production-focused one. Strategically support key industries and invest radically in vocational and tech education.</p>
                        </Card>
                        <Card title="Illustrative GDP Per Capita Growth">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={skData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" stroke="#64748b" />
                                    <YAxis stroke="#64748b" tickFormatter={(value) => `$${Number(value).toLocaleString()}`}/>
                                    <Tooltip content={<GdpTooltip />} />
                                    <Legend />
                                    <Line type="monotone" dataKey="GDP Per Capita (USD)" stroke="#2563EB" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                                </LineChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                );
            case 'sg':
                 return (
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <Card title="Singapore: From Swamp to Metropolis">
                            <p className="text-slate-600 mb-4">A tiny nation with no natural resources, Singapore leveraged pragmatic governance and zero-tolerance for corruption to become a global financial hub.</p>
                            <p className="text-yellow-700 font-semibold">Adaptable Lesson for Nigeria:</p>
                            <p className="text-sm text-slate-500">A genuine, top-to-bottom war on corruption is non-negotiable. Reforming the civil service based on strict meritocracy can drastically improve efficiency.</p>
                        </Card>
                        <Card title="Illustrative Corruption Perception Improvement">
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={sgData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                     <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                     <XAxis type="number" domain={[0, 100]} stroke="#64748b" />
                                     <YAxis type="category" dataKey="name" width={50} interval={0} stroke="#64748b" />
                                     <Tooltip content={<CpiTooltip />} cursor={{fill: '#f1f5f9'}} />
                                     <Legend />
                                     <Bar dataKey="Corruption Perception Score" fill="#15803D" background={{ fill: '#e2e8f0' }} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                );
            case 'my':
                return (
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <Card title="Malaysia: Economic Diversification">
                            <p className="text-slate-600 mb-4">Malaysia successfully transitioned from a reliance on raw materials like rubber and tin to a diversified economy with a strong manufacturing and technology base through its "Look East" policy and strategic industrial planning.</p>
                            <p className="text-yellow-700 font-semibold">Adaptable Lesson for Nigeria:</p>
                            <p className="text-sm text-slate-500">Develop and commit to a long-term industrial master plan that goes beyond oil. Create special economic zones and incentives to boost local manufacturing, processing of raw materials, and assembly plants.</p>
                        </Card>
                        <Card title="Manufacturing Value Added (% of GDP)">
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={myData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" stroke="#64748b" />
                                    <YAxis stroke="#64748b" tickFormatter={(value) => `${value}%`}/>
                                    <Tooltip content={<MvaTooltip />} cursor={{fill: '#f1f5f9'}} />
                                    <Legend />
                                    <Bar dataKey="Manufacturing (% of GDP)" fill="#D97706" background={{ fill: '#e2e8f0' }} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                );
            case 'in':
                return (
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <Card title="India: The IT Services Revolution">
                            <p className="text-slate-600 mb-4">Capitalizing on its large, English-speaking, and technically-skilled population, India built a world-class IT services industry from the ground up, becoming the world's back office and a hub for software development.</p>
                            <p className="text-yellow-700 font-semibold">Adaptable Lesson for Nigeria:</p>
                            <p className="text-sm text-slate-500">Invest massively in digital literacy and tech hubs (like Yaba). Foster policies that support tech startups and service outsourcing. Nigeria's young, creative population is its greatest asset for a digital economy.</p>
                        </Card>
                        <Card title="IT Services Exports Growth (USD)">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={inData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" stroke="#64748b" />
                                    <YAxis stroke="#64748b" tickFormatter={(value) => `$${value}B`}/>
                                    <Tooltip content={<ItTooltip />} />
                                    <Legend />
                                    <Line type="monotone" dataKey="IT Exports (Billion USD)" stroke="#4F46E5" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                                </LineChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                );
            case 'cn':
                return (
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <Card title="China: Monumental Poverty Reduction">
                            <p className="text-slate-600 mb-4">Through market-oriented reforms, massive infrastructure investment, and targeted development goals, China lifted over 800 million people out of extreme poverty in just a few decades, an unprecedented achievement in human history.</p>
                            <p className="text-yellow-700 font-semibold">Adaptable Lesson for Nigeria:</p>
                            <p className="text-sm text-slate-500">Focus on large-scale infrastructure projects (power, roads, rail) to connect markets and create jobs. Implement targeted social investment programs and agricultural reforms to lift the rural poor, unlocking massive economic potential.</p>
                        </Card>
                        <Card title="Decline in Extreme Poverty Rate">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={cnData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" stroke="#64748b" />
                                    <YAxis stroke="#64748b" tickFormatter={(value) => `${value}%`}/>
                                    <Tooltip content={<PovertyTooltip />} />
                                    <Legend />
                                    <Line type="monotone" dataKey="Extreme Poverty Rate (%)" stroke="#DC2626" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                                </LineChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section id="blueprints" className="py-20 px-4 scroll-mt-16 bg-slate-100">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">Global Blueprints for Transformation</h2>
                <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">Lessons from nations that have risen from poverty to prosperity.</p>
            </div>
            <div className="flex justify-center mb-8">
                <div className="inline-flex rounded-md shadow-sm" role="group">
                    <CountryButton label="South Korea" isActive={activeCountry === 'sk'} onClick={() => setActiveCountry('sk')} />
                    <CountryButton label="Singapore" isActive={activeCountry === 'sg'} onClick={() => setActiveCountry('sg')} />
                    <CountryButton label="Malaysia" isActive={activeCountry === 'my'} onClick={() => setActiveCountry('my')} />
                    <CountryButton label="India" isActive={activeCountry === 'in'} onClick={() => setActiveCountry('in')} />
                    <CountryButton label="China" isActive={activeCountry === 'cn'} onClick={() => setActiveCountry('cn')} />
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto">
                {renderContent()}
            </div>
        </section>
    );
};

export default Blueprints;