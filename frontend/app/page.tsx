"use client";

import { useState, useEffect } from "react";
import SwimmingChart from "../components/SwimmingChart";
import { Trophy, TrendingDown, Activity, MapPin, ChevronDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { translations, Language, translateEvent, translateCountry } from '../utils/translations';

interface Options {
  events: string[];
  genders: string[];
  countries: string[];
}

const LANGUAGES = {
  pt: { label: 'Português', flag: '🇧🇷' },
  en: { label: 'English', flag: '🇺🇸' },
  es: { label: 'Español', flag: '🇪🇸' },
  fr: { label: 'Français', flag: '🇫🇷' },
  zh: { label: '中文', flag: '🇨🇳' }
};

// Função helper para formatar segundos em MM'SS"CC
function formatTime(seconds: number) {
  if (seconds === null || seconds === undefined) return '-';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.round((seconds - Math.floor(seconds)) * 100);
  
  const mStr = m.toString().padStart(2, '0');
  const sStr = s.toString().padStart(2, '0');
  const msStr = ms.toString().padStart(2, '0');

  return `${mStr}'${sStr}"${msStr}`;
}

export default function Home() {
  const [lang, setLang] = useState<Language>('pt');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const t = translations[lang];

  const [options, setOptions] = useState<Options>({ events: [], genders: [], countries: [] });
  
  const [selectedEvent, setSelectedEvent] = useState<string>("");
  const [selectedGender, setSelectedGender] = useState<string>("Men");
  const [selectedCountry, setSelectedCountry] = useState<string>("BRA");
  
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch options on load
  useEffect(() => {
    fetch("http://localhost:8000/options")
      .then((res) => res.json())
      .then((data) => {
        setOptions(data);
        if (data.events.length > 0) {
          const defaultEvent = data.events.find((e: string) => e.includes("100m Freestyle")) || data.events[0];
          setSelectedEvent(defaultEvent);
        }
      })
      .catch((err) => console.error("Failed to fetch options", err));
  }, []);

  // Fetch analytics data
  useEffect(() => {
    if (!selectedEvent || !selectedGender || !selectedCountry) return;

    setLoading(true);
    setMessage("");
    
    const params = new URLSearchParams({
      event: selectedEvent,
      gender: selectedGender,
      country: selectedCountry
    });

    fetch(`http://localhost:8000/analytics?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          setMessage(data.message);
          setChartData(null);
        } else {
          setChartData(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch analytics", err);
        setLoading(false);
      });
  }, [selectedEvent, selectedGender, selectedCountry]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'pt' ? 'Análise de' : lang === 'en' ? 'Olympic' : lang === 'es' ? 'Análisis de' : lang === 'fr' ? 'Analyse de' : '奥运'} <span className="text-blue-600">{lang === 'pt' ? 'Natação Olímpica' : lang === 'en' ? 'Swimming Analytics' : lang === 'es' ? 'Natación Olímpica' : lang === 'fr' ? 'la Natation Olympique' : '游泳分析'}</span>
            </h1>
            <p className="text-slate-500 mt-2 text-lg">
              {t.subtitle}
            </p>
          </div>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50 transition-all text-slate-700 font-medium text-sm"
            >
              <span className="text-lg">{LANGUAGES[lang].flag}</span>
              <span>{LANGUAGES[lang].label}</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                {(Object.keys(LANGUAGES) as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      setLang(l);
                      setIsLangOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-slate-50 transition-colors ${lang === l ? 'bg-slate-50 font-bold text-blue-600' : 'text-slate-600'}`}
                  >
                    <span className="text-lg">{LANGUAGES[l].flag}</span>
                    <span>{LANGUAGES[l].label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            {/* Event Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{t.select_event}</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium transition-all hover:border-blue-300"
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value)}
              >
                {options.events.map(event => (
                  <option key={event} value={event}>{translateEvent(event, lang)}</option>
                ))}
              </select>
            </div>

            {/* Gender Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{t.select_gender}</label>
              <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200">
                {options.genders.map(gender => (
                  <button
                    key={gender}
                    onClick={() => setSelectedGender(gender)}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all ${
                      selectedGender === gender 
                        ? 'bg-white text-blue-600 shadow-sm border border-slate-100' 
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {t.genders[gender as keyof typeof t.genders] || gender}
                  </button>
                ))}
              </div>
            </div>

            {/* Country Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{t.select_country}</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                >
                  {options.countries.map(country => (
                    <option key={country} value={country}>{translateCountry(country, lang)}</option>
                  ))}
                </select>
              </div>
            </div>
        </div>

        {/* Main Content */}
        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"></div>
            <p className="text-slate-400 animate-pulse">{t.loading}</p>
          </div>
        ) : message ? (
          <div className="h-64 flex items-center justify-center bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 text-slate-500">
            {message}
          </div>
        ) : chartData ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Gold Card */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                <div className="p-4 bg-yellow-100 text-yellow-700 rounded-full">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.world_record}</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {chartData.gold.length > 0
                      ? formatTime(Math.min(...chartData.gold.map((d: any) => d.TimeSeconds)))
                      : '-'}
                  </p>
                </div>
              </div>

              {/* Country Card */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                <div className={`p-4 rounded-full ${selectedCountry === 'BRA' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{translateCountry(selectedCountry, lang)} {t.country_best}</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {chartData.country.length 
                      ? formatTime(Math.min(...chartData.country.map((d: any) => d.TimeSeconds)))
                      : t.no_data}
                  </p>
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                <div className="p-4 bg-slate-100 text-slate-600 rounded-full">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.gap}</p>
                  <p className="text-2xl font-bold text-slate-900">
                   {(() => {
                     if (!chartData.gold || chartData.gold.length === 0) return '-';
                     
                     const lastGold = chartData.gold[chartData.gold.length - 1];
                     if (!lastGold) return '-';

                     const lastCountry = chartData.country.find((c: any) => c.Year === lastGold.Year);
                     
                     if (lastCountry) {
                       const diff = lastCountry.TimeSeconds - lastGold.TimeSeconds;
                       return `+${diff.toFixed(2)}s`;
                     }
                     return '-';
                   })()}
                  </p>
                </div>
              </div>
            </div>

            {/* Main Chart */}
            <SwimmingChart 
              goldData={chartData.gold} 
              countryData={chartData.country} 
              countryCode={selectedCountry}
              eventLabel={`${translateEvent(selectedEvent, lang)} (${t.genders[selectedGender as keyof typeof t.genders] || selectedGender})`}
              lang={lang}
            />

            {/* Extra Insights Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Dominance Chart */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  {t.dominance}
                </h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={chartData.top_countries}
                      margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis 
                        type="category" 
                        dataKey="Team" 
                        width={50} 
                        tick={{fontSize: 12, fontWeight: 'bold', fill: '#475569'}} 
                        tickFormatter={(val) => translateCountry(val, lang)}
                      />
                      <RechartsTooltip 
                        cursor={{fill: '#f1f5f9'}}
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                      />
                      <Bar dataKey="Count" name={t.gold_medals} radius={[0, 4, 4, 0]} barSize={32}>
                        {chartData.top_countries?.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#fbbf24' : '#94a3b8'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Hall of Fame */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-500" />
                  {t.hall_of_fame}
                </h3>
                <div className="space-y-3">
                  {chartData.top_athletes?.map((athlete: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className={`
                          flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold shadow-sm
                          ${index === 0 ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' : 
                            index === 1 ? 'bg-slate-200 text-slate-700 border border-slate-300' : 
                            index === 2 ? 'bg-orange-100 text-orange-800 border border-orange-200' : 'bg-white text-slate-500 border border-slate-200'}
                        `}>
                          {index + 1}
                        </span>
                        <span className="font-medium text-slate-700 text-sm">{athlete.Athlete}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-slate-900">{athlete.Count}</span>
                        <Trophy className="w-4 h-4 text-yellow-500" />
                      </div>
                    </div>
                  ))}
                  {(!chartData.top_athletes || chartData.top_athletes.length === 0) && (
                    <p className="text-slate-400 text-center py-10">{t.no_data}</p>
                  )}
                </div>
              </div>

            </div>

          </div>
        ) : (
          <div className="text-center text-slate-400 py-20">{t.select_prompt}</div>
        )}
      </div>
    </main>
  );
}
