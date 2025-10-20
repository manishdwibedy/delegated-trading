
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PerformanceRecord } from '../types';

interface PerformanceChartProps {
  data: PerformanceRecord[];
  initialTVL: number;
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ data, initialTVL }) => {
  const chartData = [
    { name: 'Start', tvl: initialTVL },
    ...data.map((record, index) => ({
      name: `Trade ${index + 1}`,
      tvl: record.tvl,
    })),
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-gray-600 rounded-md p-3">
          <p className="label font-semibold text-white">{`${label}`}</p>
          <p className="intro text-cyan-400">{`TVL: $${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey="name" stroke="#A0AEC0" />
          <YAxis 
            stroke="#A0AEC0" 
            tickFormatter={(value) => `$${Number(value).toLocaleString()}`} 
            domain={['dataMin', 'dataMax']}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#E2E8F0' }}/>
          <Line type="monotone" dataKey="tvl" stroke="#2DD4BF" strokeWidth={2} activeDot={{ r: 8 }} dot={{ fill: '#2DD4BF' }} name="Total Value Locked (TVL)"/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
