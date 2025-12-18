
import React, { useState, useRef, useEffect } from 'react';
import { generateTimeManagementSolution } from './services/geminiService';
import { KMSResponse } from './types';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<KMSResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await generateTimeManagementSolution(input);
      setResult(data);
    } catch (err) {
      setError('Maaf, sistem sedang sibuk. Silakan coba lagi nanti.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [result]);

  return (
    <div className="min-h-screen pb-20 selection:bg-sky-200">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-sky-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-200">
              <span className="text-white font-black text-xl">T</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">TimeMaster <span className="text-sky-600 italic">AI'VLNS</span></h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Knowledge Management System</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span className="text-sm font-medium text-slate-500 hover:text-sky-600 cursor-pointer transition-colors">Resources</span>
            <span className="text-sm font-medium text-slate-500 hover:text-sky-600 cursor-pointer transition-colors">Guide</span>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 mt-12">
        {/* Hero Section */}
        <header className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Kendalikan Waktumu, <span className="text-sky-600">Taklukkan Tugasmu.</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            TimeMaster AI'VLNS membantu mahasiswa mendiagnosis masalah manajemen waktu dan memberikan rencana aksi nyata dalam hitungan detik.
          </p>
        </header>

        {/* Input Card */}
        <section className="bg-white p-8 rounded-[2rem] shadow-xl shadow-sky-100 border border-sky-50 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-bl-full -z-0 opacity-50"></div>
          
          <form onSubmit={handleSubmit} className="relative z-10">
            <label className="block text-slate-700 font-bold mb-3 text-lg">
              Apa yang membuatmu kewalahan hari ini?
            </label>
            <textarea
              className="w-full h-40 p-4 rounded-2xl border-2 border-sky-100 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 transition-all outline-none text-slate-700 placeholder:text-slate-400 leading-relaxed resize-none"
              placeholder="Contoh: 'Aku ada 3 tugas kuliah yang deadlinenya besok, rapat organisasi jam 7 malam, dan belum sempat belajar untuk UTS...'"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://picsum.photos/seed/${i}/40/40`} className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
                ))}
                <div className="w-8 h-8 rounded-full bg-sky-100 border-2 border-white flex items-center justify-center text-[10px] text-sky-600 font-bold">+2k</div>
              </div>
              
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className={`w-full sm:w-auto px-10 py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-3 ${
                  loading 
                    ? 'bg-slate-400 cursor-not-allowed' 
                    : 'bg-sky-600 hover:bg-sky-700 active:scale-95 shadow-sky-200'
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Menganalisis...
                  </>
                ) : (
                  <>
                    <span>Dapatkan Rencana Aksi</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Error Handling */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 border border-red-100 flex items-center gap-3 animate-shake">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Result Area */}
        <div ref={resultRef}>
          {result && <ResultDisplay data={result} />}
        </div>

        {/* Empty State */}
        {!result && !loading && (
          <div className="text-center py-20 border-2 border-dashed border-sky-200 rounded-[2rem] opacity-40">
            <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="text-slate-400 font-medium">Belum ada input. Tuliskan keluhan atau jadwalmu di atas.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 bg-slate-900 text-slate-400">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 grayscale brightness-200">
            <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-sm">T</span>
            </div>
            <span className="text-sm font-bold tracking-tight text-white">TimeMaster AI'VLNS</span>
          </div>
          <p className="text-sm">© 2024 KMS Manajemen Waktu Mahasiswa. Didesain untuk produktivitas.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-sky-400">Privacy</a>
            <a href="#" className="hover:text-sky-400">Terms</a>
            <a href="#" className="hover:text-sky-400">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
