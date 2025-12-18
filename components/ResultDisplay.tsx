
import React from 'react';
import { KMSResponse } from '../types';

interface ResultDisplayProps {
  data: KMSResponse;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ data }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Diagnosis & Knowledge Base */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-sky-100 rounded-lg">
              <svg className="w-6 h-6 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800">Diagnosis Masalah</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">{data.diagnosis}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-sky-100 rounded-lg">
              <svg className="w-6 h-6 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800">Knowledge Base Solution</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">{data.solution}</p>
        </div>
      </div>

      {/* Actionable Worksheet Table */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-sky-50 bg-sky-50/30">
          <h3 className="text-lg font-bold text-slate-800">Actionable Worksheet</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-sky-50/50 text-sky-800 text-sm font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Nama Tugas</th>
                <th className="px-6 py-4">Prioritas</th>
                <th className="px-6 py-4">Estimasi</th>
                <th className="px-6 py-4">Teknik Eksekusi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-50">
              {data.worksheet.map((item, idx) => (
                <tr key={idx} className="hover:bg-sky-50/30 transition-colors">
                  <td className="px-6 py-4 text-slate-700 font-medium">{item.task}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      item.priority.toLowerCase().includes('tinggi') ? 'bg-red-100 text-red-600' :
                      item.priority.toLowerCase().includes('sedang') ? 'bg-amber-100 text-amber-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.time}</td>
                  <td className="px-6 py-4 text-sky-600 font-medium">{item.technique}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mindset Tip */}
      <div className="bg-sky-600 text-white p-6 rounded-2xl shadow-lg flex items-start gap-4 transform hover:scale-[1.01] transition-transform">
        <div className="p-2 bg-white/20 rounded-lg shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <h4 className="font-bold mb-1">Evaluasi Mindset</h4>
          <p className="text-sky-50 leading-relaxed">{data.mindsetTip}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
