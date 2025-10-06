
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { PlatformData } from '../types';

interface PlatformPerformanceChartProps {
    data: PlatformData[];
}

const PlatformPerformanceChart: React.FC<PlatformPerformanceChartProps> = ({ data }) => {
    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" horizontal={false} />
                    <XAxis type="number" stroke="#94a3b8" />
                    <YAxis type="category" dataKey="name" stroke="#94a3b8" width={80} />
                    <Tooltip 
                        cursor={{fill: '#475569_50'}}
                        contentStyle={{ 
                            backgroundColor: '#1e293b', 
                            borderColor: '#475569' 
                        }} 
                        labelStyle={{ color: '#cbd5e1' }}
                    />
                    <Bar dataKey="engagement" fill="#8884d8" barSize={30}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

// Recharts doesn't export Cell, so we need a workaround for it to work with Bar
const Cell = (props: any) => {
    return <rect {...props} />;
};


export default PlatformPerformanceChart;
