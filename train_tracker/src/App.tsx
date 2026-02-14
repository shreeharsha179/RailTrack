import { useState, useEffect } from 'react';
import { Train, RefreshCw, Moon, Sun } from 'lucide-react';
import { fetchTrainStatus, getTrainsBetweenStations } from './services/api';
import type { TrainStatus, TrainSummary } from './types';
import SearchForm from './components/SearchForm';
import StationSearch from './components/StationSearch';
import TrainList from './components/TrainList';
import StatusDisplay from './components/StatusDisplay';
import Timeline from './components/Timeline';
import clsx from 'clsx';

type SearchMode = 'number' | 'station';

function App() {
  const [searchMode, setSearchMode] = useState<SearchMode>('number');
  const [trainStatus, setTrainStatus] = useState<TrainStatus | null>(null);
  const [trainsList, setTrainsList] = useState<TrainSummary[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dark Mode State
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleSearchByNumber = async (trainNumber: string) => {
    setLoading(true);
    setError(null);
    setTrainStatus(null);
    setTrainsList(null); // Clear list if searching directly
    try {
      const data = await fetchTrainStatus(trainNumber);
      setTrainStatus(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch train status. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchByStation = async (source: string, destination: string) => {
    setLoading(true);
    setError(null);
    setTrainStatus(null);
    setTrainsList(null);
    try {
      const data = await getTrainsBetweenStations(source, destination);
      setTrainsList(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch trains. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTrain = (trainNumber: string) => {
    // Switch view effectively by searching for this number
    handleSearchByNumber(trainNumber);
  };

  const resetSearch = () => {
    setTrainStatus(null);
    setTrainsList(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 relative overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-100/50 dark:bg-blue-900/20 rounded-full blur-3xl opacity-60 dark:opacity-40 -z-10 pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-100/40 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-50 dark:opacity-30 -z-10 pointer-events-none transition-colors duration-500" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b-0 transition-colors duration-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => window.location.reload()}
          >
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <Train className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 tracking-tight">
                RailTrack India
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 active:scale-95 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => window.location.reload()}
              className="p-2.5 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 active:scale-95 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              title="Refresh"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Intro / Search Section */}
        <section className={clsx(
          "transition-all duration-700 ease-out",
          (trainStatus || trainsList) ? 'py-4' : 'py-20 text-center'
        )}>
          {!(trainStatus || trainsList) && (
            <div className="mb-10 space-y-6 animate-fade-in-up">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-sm font-medium mb-4">
                🚀 Live Train Status
              </div>
              <h2 className="text-5xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Track your journey,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                  simplified.
                </span>
              </h2>

              {/* Search Mode Toggle */}
              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={() => setSearchMode('number')}
                  className={clsx(
                    "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                    searchMode === 'number'
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg"
                      : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  Search by Number
                </button>
                <button
                  onClick={() => setSearchMode('station')}
                  className={clsx(
                    "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                    searchMode === 'station'
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg"
                      : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  Search by Station
                </button>
              </div>
            </div>
          )}

          <div className={clsx(
            "transition-all duration-500",
            !(trainStatus || trainsList) && "hover:scale-[1.02]"
          )}>
            {searchMode === 'number' ? (
              <SearchForm onSearch={handleSearchByNumber} isLoading={loading} centered={!(trainStatus || trainsList)} />
            ) : (
              <StationSearch onSearch={handleSearchByStation} isLoading={loading} centered={!(trainStatus || trainsList)} />
            )}
          </div>

          {/* Helper Buttons for Demo */}
          {!(trainStatus || trainsList) && !loading && searchMode === 'number' && (
            <div className="mt-8 flex justify-center gap-3 animate-fade-in-up delay-200">
              <button
                onClick={() => handleSearchByNumber('12345')}
                className="px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Try 12345
              </button>
              <button
                onClick={() => handleSearchByNumber('12056')}
                className="px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Try 12056
              </button>
            </div>
          )}
          {!(trainStatus || trainsList) && !loading && searchMode === 'station' && (
            <div className="mt-8 flex justify-center gap-3 animate-fade-in-up delay-200">
              <span className="text-xs text-slate-400 dark:text-slate-500 self-center">Try:</span>
              <button
                onClick={() => handleSearchByStation('NDLS', 'CNB')}
                className="px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                NDLS → CNB
              </button>
            </div>
          )}
        </section>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-fade-in-up">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-100 dark:border-blue-900/30 border-t-blue-600 dark:border-t-blue-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/20 rounded-full"></div>
              </div>
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-medium animate-pulse">
              {searchMode === 'number' ? 'Locating train...' : 'Searching routes...'}
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-md mx-auto p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-2xl flex items-start gap-4 animate-bounce-in shadow-sm">
            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 dark:text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-red-900 dark:text-red-200">Unable to complete request</h3>
              <p className="text-sm text-red-700 dark:text-red-300 mt-1 leading-relaxed">{error}</p>
              <button
                onClick={resetSearch}
                className="mt-3 text-xs font-bold text-red-600 dark:text-red-400 hover:underline"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Results Level 1: List of Trains */}
        {trainsList && !loading && !trainStatus && (
          <TrainList trains={trainsList} onSelectTrain={handleSelectTrain} />
        )}

        {/* Results Level 2: Detailed Status */}
        {trainStatus && !loading && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex justify-start">
              <button
                onClick={() => {
                  setTrainStatus(null);
                  // If we came from a list, showing list again is natural
                  // If we came from number search, it just clears to search form
                }}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Results
              </button>
            </div>
            <StatusDisplay status={trainStatus} />
            <Timeline route={trainStatus.route} currentLocationIndex={trainStatus.currentLocationIndex} />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm py-10 transition-colors duration-500">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-slate-400 dark:text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} RailTrack India.
            <span className="mx-2 text-slate-300 dark:text-slate-700">•</span>
            Made with <span className="text-red-400 mx-0.5">❤️</span> for Indian Railways
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
