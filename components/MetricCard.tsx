
import React from 'react';
import type { Metric } from '../types';

const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
);

const ArrowDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
);


const MetricCard: React.FC<Metric> = ({ title, value, change, changeType }) => {
    const isIncrease = changeType === 'increase';
    const changeColor = isIncrease ? 'text-green-400' : 'text-red-400';
    
    return (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
            <p className="text-slate-400 text-sm font-medium">{title}</p>
            <div className="flex justify-between items-end mt-2">
                <p className="text-3xl font-bold text-white">{value}</p>
                <div className={`flex items-center text-sm font-semibold ${changeColor}`}>
                    {isIncrease ? <ArrowUpIcon /> : <ArrowDownIcon />}
                    <span className="ml-1">{change}</span>
                </div>
            </div>
        </div>
    );
};

export default MetricCard;
