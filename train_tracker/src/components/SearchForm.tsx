import React, { useState } from 'react';
import { Search, ArrowRight, X } from 'lucide-react';
import clsx from 'clsx';

interface SearchFormProps {
    onSearch: (trainNumber: string) => void;
    isLoading: boolean;
    centered?: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading, centered = false }) => {
    const [trainNumber, setTrainNumber] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (trainNumber.trim()) {
            onSearch(trainNumber.trim());
        }
    };

    const clearInput = () => setTrainNumber('');

    return (
        <form
            onSubmit={handleSubmit}
            className={clsx(
                "relative group w-full transition-all duration-500",
                centered ? "max-w-lg mx-auto" : "max-w-3xl mx-auto"
            )}
        >
            <div className="relative z-10">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Search className={clsx(
                        "h-5 w-5 transition-colors duration-300",
                        "text-slate-400 group-focus-within:text-blue-600 dark:text-slate-500 dark:group-focus-within:text-blue-400"
                    )} />
                </div>
                <input
                    type="text"
                    className={clsx(
                        "block w-full pl-14 pr-32 py-4 rounded-full border border-transparent",
                        "bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/60 dark:shadow-slate-900/40",
                        "text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-lg",
                        "focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:outline-none focus:border-blue-100 dark:focus:border-slate-600",
                        "transition-all duration-300",
                        isLoading && "opacity-70 cursor-wait"
                    )}
                    placeholder="Enter Train Number (e.g. 12345)"
                    value={trainNumber}
                    onChange={(e) => setTrainNumber(e.target.value)}
                    disabled={isLoading}
                />

                <div className="absolute inset-y-2 right-2 flex items-center gap-2">
                    {trainNumber && !isLoading && (
                        <button
                            type="button"
                            onClick={clearInput}
                            className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            tabIndex={-1}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading || !trainNumber.trim()}
                        className={clsx(
                            "px-6 py-2 rounded-full flex items-center gap-2 font-semibold text-white",
                            "bg-gradient-to-r from-blue-600 to-indigo-600",
                            "hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02]",
                            "active:scale-95 transition-all duration-300",
                            "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:shadow-none"
                        )}
                    >
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            </span>
                        ) : (
                            <ArrowRight className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </div>
            {/* Decorative glow behind search bar */}
            <div className="absolute inset-4 bg-blue-500/10 dark:bg-blue-400/5 rounded-full blur-xl -z-10 group-focus-within:bg-blue-500/20 dark:group-focus-within:bg-blue-400/10 transition-colors duration-300 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100" />
        </form>
    );
};

export default SearchForm;
