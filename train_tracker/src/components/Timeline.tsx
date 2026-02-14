import React from 'react';
import type { TrainStatus } from '../types';
import { MapPin, ArrowDown } from 'lucide-react';
import clsx from 'clsx';

interface TimelineProps {
    route: TrainStatus['route'];
    currentLocationIndex: number;
}

const Timeline: React.FC<TimelineProps> = ({ route, currentLocationIndex }) => {
    return (
        <div className="w-full max-w-4xl mx-auto glass-panel rounded-2xl p-6 md:p-8 animate-fade-in-up delay-200">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-8 flex items-center gap-2">
                <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                    <MapPin className="w-5 h-5" />
                </div>
                Live Route
            </h3>

            <div className="relative pl-4 md:pl-8 space-y-0">
                {/* Vertical Line */}
                <div className="absolute top-4 bottom-4 left-[27px] md:left-[43px] w-0.5 bg-slate-200 dark:bg-slate-700" />

                {route.map((station, index) => {
                    const isPast = index < currentLocationIndex;
                    const isCurrent = index === currentLocationIndex;

                    return (
                        <div
                            key={station.code}
                            className={clsx(
                                "relative pl-10 md:pl-12 py-6 transition-all duration-500 group",
                                isCurrent && "py-8"
                            )}
                        >
                            {/* Dot / Indicator */}
                            <div
                                className={clsx(
                                    "absolute left-[18.5px] md:left-[34.5px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-[3px] z-10 transition-all duration-300",
                                    isPast ? "bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500 scale-75" :
                                        isCurrent ? "bg-white dark:bg-slate-900 border-blue-600 dark:border-blue-500 ring-4 ring-blue-100 dark:ring-blue-900/30 w-6 h-6" :
                                            "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 scale-75"
                                )}
                            >
                                {isCurrent && (
                                    <div className="absolute inset-0 rounded-full animate-ping bg-blue-400 opacity-20" />
                                )}
                            </div>

                            {/* Content Card */}
                            <div className={clsx(
                                "flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl border transition-all duration-300",
                                isCurrent ? "bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800/50 shadow-md scale-[1.02]" :
                                    "bg-white dark:bg-slate-800/50 border-slate-100 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm"
                            )}>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h4 className={clsx("font-bold text-lg", isCurrent ? "text-blue-900 dark:text-blue-400" : "text-slate-800 dark:text-slate-200")}>
                                            {station.name}
                                        </h4>
                                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-600">
                                            {station.code}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        <span>{station.distance}</span>
                                        {station.platform && (
                                            <>
                                                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                                                <span>PF {station.platform}</span>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 md:gap-10">
                                    <div className="text-center">
                                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider mb-0.5">Arr</p>
                                        <p className={clsx("font-bold tabular-nums", isCurrent ? "text-blue-700 dark:text-blue-400" : "text-slate-700 dark:text-slate-300")}>
                                            {station.arrivalTime}
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider mb-0.5">Dep</p>
                                        <p className={clsx("font-bold tabular-nums", isCurrent ? "text-blue-700 dark:text-blue-400" : "text-slate-700 dark:text-slate-300")}>
                                            {station.departureTime}
                                        </p>
                                    </div>
                                    {station.halt !== '--' && (
                                        <div className="hidden sm:block text-center px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Halt</p>
                                            <p className="text-xs font-bold text-slate-600 dark:text-slate-400">{station.halt}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Connector Highlight for Current Segment */}
                            {isCurrent && index < route.length - 1 && (
                                <div className="absolute top-1/2 left-[27px] md:left-[43px] bottom-[-50%] w-0.5 bg-blue-200 dark:bg-blue-800 z-0" />
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 text-center">
                <button className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium flex items-center justify-center gap-1 mx-auto transition-colors">
                    <ArrowDown className="w-4 h-4" />
                    View Full Route
                </button>
            </div>
        </div>
    );
};

export default Timeline;
