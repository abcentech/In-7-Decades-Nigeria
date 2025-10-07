import React, { forwardRef } from 'react';
import { CREED_TEXT } from '../constants';

interface PrintableCreedProps {
    firstName: string;
    lastName: string;
    date: string;
}

// Fix: Destructure the 'date' prop so it can be used in the component.
const PrintableCreed = forwardRef<HTMLDivElement, PrintableCreedProps>(({ firstName, lastName, date }, ref) => {
    const fullName = `${firstName} ${lastName}`.trim();

    return (
        <div 
            ref={ref}
            id="printable-creed" 
            className="w-[1500px] h-[1050px] bg-[#fdfbf5] font-garamond text-slate-800 p-12 flex flex-col border-[12px] border-[#008753]"
        >
            <div className="w-full h-full border-2 border-[#008753] p-8 flex flex-col items-center">
                {/* Header */}
                <div className="text-center mb-6">
                     <svg className="w-20 h-20 mx-auto mb-2 text-[#008753]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                        <path d="M12 4c-2.78 0-5.22 1.45-6.64 3.65l1.45.87C7.8 6.96 9.81 6 12 6c3.03 0 5.5 2.47 5.5 5.5 0 .58-.09 1.14-.26 1.67l1.52.88C19.69 13.1 20 12.08 20 11c0-4.42-3.58-8-8-8zm-6.64 12.35C6.78 14.55 9.22 13 12 13c2.78 0 5.22 1.45 6.64 3.65l-1.45-.87c-1.01-1.54-3.02-2.58-5.19-2.58s-4.18 1.04-5.19 2.58l-1.45.87zM12 8.5c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5z"/>
                    </svg>
                    <h1 className="text-6xl font-bold text-[#008753] tracking-wider">The Nation Builder's Creed</h1>
                    <div className="w-64 h-px bg-slate-400 mx-auto mt-2"></div>
                </div>

                {/* Body */}
                <div className="flex-grow text-2xl leading-relaxed text-center px-8">
                    <p className="mb-4">{CREED_TEXT.p1}</p>
                    <p className="font-semibold text-3xl mb-4 text-[#008753]">{CREED_TEXT.p2}</p>
                    <div className="text-left text-xl grid grid-cols-2 gap-x-12 gap-y-2 mx-auto max-w-6xl">
                        <p className="font-bold col-span-2">{CREED_TEXT.p3}</p>
                        {CREED_TEXT.list.map((item, index) => (
                            <li key={index} className="list-none flex items-start">
                                <span className="text-[#008753] mr-2 text-3xl mt-[-4px]">&#9670;</span>{item}
                            </li>
                        ))}
                    </div>
                    <p className="mt-6 text-2xl">{CREED_TEXT.p4}</p>
                </div>

                {/* Footer / Signature */}
                <div className="w-full mt-auto pt-4">
                    <div className="max-w-xl mx-auto text-center">
                        <p className="text-3xl font-bold border-b-2 border-slate-700 pb-2 text-slate-800">
                           {fullName || "____________________________"}
                        </p>
                        <p className="text-sm mt-1">Signed by</p>
                    </div>

                    <div className="flex justify-between items-end text-sm mt-8 text-slate-600">
                        <p>Signed on this {date}</p>
                        <p className="font-bold text-2xl text-[#008753]">{CREED_TEXT.p5}</p>
                        <p>@KidsInspiringNation</p>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default PrintableCreed;