import React from 'react';
import type { TrainSummary } from '../types';
import { Clock, Calendar, ArrowRight, Train } from 'lucide-react';

interface TrainListProps {
    trains: TrainSummary[];
    onSelectTrain: (trainNumber: string) => void;
}

const TrainList: React.FC<TrainListProps> = ({ trains, onSelectTrain }) => {
    if (trains.length === 0) {
        return (
            <div className="text-center py-20 animate-fade-in-up">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Train className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 dark:text-white">No trains found</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Try searching for generic routes like "NDLS" to "CNB" or "HWH" to "NDLS".</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto space-y-4 animate-fade-in-up">
            <div className="flex items-center justify-between px-2 mb-2">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Available Trains</h2>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{trains.length} results</span>
            </div>

            <div className="grid gap-4">
                {trains.map((train) => (
                    <div
                        key={train.trainNumber}
                        onClick={() => onSelectTrain(train.trainNumber)}
                        className="group bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700/50 shadow-sm hover:shadow-md dark:shadow-slate-900/50 cursor-pointer transition-all duration-300"
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

                            {/* Train Info */}
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs font-bold font-mono">
                                        {train.trainNumber}
                                    </span>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {train.trainName}
                                    </h3>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="w-4 h-4" />
                                        <span>{train.days.includes('Daily') ? 'Daily' : train.days.join(', ')}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4" />
                                        <span>{train.duration}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Timings */}
                            <div className="flex items-center gap-8 md:gap-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 md:px-6 md:py-3">
                                <div className="text-center">
                                    <p className="text-lg font-bold text-slate-800 dark:text-white">{train.departureTime}</p>
                                    <p className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold">{train.source}</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                                    <span className="text-[10px] text-slate-400 font-medium">{train.duration}</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-lg font-bold text-slate-800 dark:text-white">{train.arrivalTime}</p>
                                    <p className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold">{train.destination}</p>
                                </div>
                            </div>

                            {/* Action Arrow */}
                            <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-colors">
                                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrainList;
