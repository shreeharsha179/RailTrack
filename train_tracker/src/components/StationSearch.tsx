import React, { useState } from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

interface StationSearchProps {
    onSearch: (source: string, destination: string) => void;
    isLoading: boolean;
    centered?: boolean;
}

const StationSearch: React.FC<StationSearchProps> = ({ onSearch, isLoading, centered = false }) => {
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (source.trim() && destination.trim()) {
            onSearch(source.trim(), destination.trim());
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className={clsx(
                "relative group w-full transition-all duration-500",
                centered ? "max-w-xl mx-auto" : "max-w-4xl mx-auto"
            )}
        >
            <div className="relative z-10 flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                    </div>
                    <input
                        type="text"
                        className={clsx(
                            "block w-full pl-11 pr-4 py-4 rounded-xl border-transparent",
                            "bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/40",
                            "text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500",
                            "focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:outline-none focus:border-blue-100 dark:focus:border-slate-600",
                            "transition-all duration-300",
                            isLoading && "opacity-70 cursor-wait"
                        )}
                        placeholder="From Station (e.g. NDLS)"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        disabled={isLoading}
                    />
                </div>

                <div className="hidden md:flex items-center justify-center text-slate-400 dark:text-slate-600">
                    <ArrowRight className="w-5 h-5" />
                </div>

                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                    </div>
                    <input
                        type="text"
                        className={clsx(
                            "block w-full pl-11 pr-4 py-4 rounded-xl border-transparent",
                            "bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/40",
                            "text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500",
                            "focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:outline-none focus:border-blue-100 dark:focus:border-slate-600",
                            "transition-all duration-300",
                            isLoading && "opacity-70 cursor-wait"
                        )}
                        placeholder="To Station (e.g. CNB)"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        disabled={isLoading}
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading || !source.trim() || !destination.trim()}
                    className={clsx(
                        "md:w-auto w-full px-8 py-4 rounded-xl flex items-center justify-center gap-2 font-semibold text-white",
                        "bg-gradient-to-r from-blue-600 to-indigo-600",
                        "hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02]",
                        "active:scale-95 transition-all duration-300",
                        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:shadow-none"
                    )}
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Search className="w-5 h-5" />
                    )}
                    <span className="hidden md:inline">Search</span>
                </button>
            </div>
        </form>
    );
};

export default StationSearch;
