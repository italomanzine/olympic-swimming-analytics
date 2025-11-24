"use client";

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { translations, Language, translateCountry } from '../utils/translations';

interface DataPoint {
  Year: number;
  TimeSeconds: number;
}

interface ChartProps {
  goldData: DataPoint[];
  countryData: DataPoint[];
  countryCode: string;
  eventLabel: string;
  lang: Language;
}

// Função helper para formatar segundos em MM'SS"CC
export function formatTime(seconds: number) {
  if (seconds === null || seconds === undefined) return '-';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.round((seconds - Math.floor(seconds)) * 100);
  
  const mStr = m.toString().padStart(2, '0');
  const sStr = s.toString().padStart(2, '0');
  const msStr = ms.toString().padStart(2, '0');

  return `${mStr}'${sStr}"${msStr}`;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-xl">
        <p className="text-slate-600 font-bold mb-2">{label}</p>
        {payload.map((p: any, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-sm text-slate-600">
              {p.name}: <span className="font-mono text-slate-900 font-bold">{formatTime(p.value)}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function SwimmingChart({ goldData, countryData, countryCode, eventLabel, lang }: ChartProps) {
  const t = translations[lang];
  const allYears = Array.from(new Set([
    ...goldData.map(d => d.Year),
    ...countryData.map(d => d.Year)
  ])).sort((a, b) => a - b);

  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);
  const ticks = [];
  
  if (allYears.length > 0) {
    let start = minYear;
    while (start % 4 !== 0) start++;
    
    for (let y = start; y <= maxYear; y += 4) {
      ticks.push(y);
    }
  }

  const chartData = allYears.map(year => {
    const gold = goldData.find(d => d.Year === year);
    const ctry = countryData.find(d => d.Year === year);
    return {
      year,
      gold: gold ? gold.TimeSeconds : null,
      country: ctry ? ctry.TimeSeconds : null,
    };
  });

  return (
    <div className="w-full h-[500px] bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <span>🏊 {t.chart_title}:</span>
        <span className="text-primary font-bold">{eventLabel}</span>
      </h3>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis 
            dataKey="year" 
            stroke="#64748b" 
            tick={{ fill: '#64748b', fontSize: 12, angle: -45, textAnchor: 'end' }}
            height={60}
            type="number"
            domain={['dataMin', 'dataMax']}
            ticks={ticks}
          />
          <YAxis 
            stroke="#64748b"
            tick={{ fill: '#64748b', fontSize: 12 }}
            tickFormatter={(val) => formatTime(val)}
            label={{ value: t.time_axis, angle: -90, position: 'insideLeft', fill: '#64748b', style: { textAnchor: 'middle' } }} 
            domain={['auto', 'auto']}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          
          <Line 
            type="monotone" 
            dataKey="gold" 
            name={t.chart_legend_gold} 
            stroke="#D4AF37" 
            strokeWidth={3}
            dot={{ r: 4, fill: "#D4AF37", strokeWidth: 0 }}
            activeDot={{ r: 8 }}
            connectNulls
          />
          
          <Line 
            type="monotone" 
            dataKey="country" 
            name={`${translateCountry(countryCode, lang)} ${t.chart_legend_country}`} 
            stroke={countryCode === 'BRA' ? '#009c3b' : '#3b82f6'} 
            strokeWidth={3}
            dot={{ r: 4, fill: countryCode === 'BRA' ? '#009c3b' : '#3b82f6', strokeWidth: 0 }}
            activeDot={{ r: 8 }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
