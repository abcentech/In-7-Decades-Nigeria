
import React from 'react';
import { Card } from './common/Card';

const Foundation: React.FC = () => {
  return (
    <section id="foundation" className="py-20 px-4 scroll-mt-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">The Scriptural Foundation</h2>
        <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">Interpreting Nehemiah's call for modern Nigeria.</p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <Card title="A RIGHT" color="blue">
          This is the inherent, God-given, and constitutional mandate every Nigerian has to participate in governance and development. It's the power to demand accountability and justice.
        </Card>
        <Card title="A PORTION" color="green">
          This represents each person's unique skills, talents, and sphere of influence. It is your specific assignment in the nation-building project, where you can make a tangible impact.
        </Card>
        <Card title="AN INHERITANCE" color="yellow">
          This refers to the shared legacy, culture, natural resources, and future potential of Nigeria. It's a collective asset we are all responsible for preserving and cultivating for generations to come.
        </Card>
      </div>
    </section>
  );
};

export default Foundation;
