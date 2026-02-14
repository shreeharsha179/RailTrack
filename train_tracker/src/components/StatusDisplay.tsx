import React from 'react';
import type { TrainStatus } from '../types';
import { Clock, MapPin, AlertTriangle, CheckCircle, Navigation } from 'lucide-react';
import clsx from 'clsx';

interface StatusDisplayProps {
    status: TrainStatus;
}

const StatusDisplay: React.FC<StatusDisplayProps> = ({ status }) => {

    const getStatusConfig = (s: string) => {
        switch (s) {
            case 'ONT': return {
                text: 'On Time',
                color: 'text-emerald-600 dark:text-emerald-400',
                bg: 'bg-emerald-50 dark:bg-emerald-900/20',
                border: 'border-emerald-200 dark:border-emerald-800',
                icon: CheckCircle
            };
            case 'DLY': return {
                text: `Delayed by ${status.delayMinutes} mins`,
                color: 'text-amber-600 dark:text-amber-400',
                bg: 'bg-amber-50 dark:bg-amber-900/20',
                border: 'border-amber-200 dark:border-amber-800',
                icon: AlertTriangle
            };
            case 'CNC': return {
                text: 'Cancelled',
                color: 'text-red-600 dark:text-red-400',
                bg: 'bg-red-50 dark:bg-red-900/20',
                border: 'border-red-200 dark:border-red-800',
                icon: AlertTriangle
            };
            default: return {
                text: 'Unknown',
                color: 'text-slate-600 dark:text-slate-400',
                bg: 'bg-slate-50 dark:bg-slate-800/50',
                border: 'border-slate-200 dark:border-slate-700',
                icon: AlertTriangle
            };
        }
    };

    const statusConfig = getStatusConfig(status.status);
    const StatusIcon = statusConfig.icon;

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            {/* Main Status Header */}
            <div className="glass-panel rounded-2xl p-6 md:p-8 animate-fade-in-up transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-bold tracking-wide border border-slate-200 dark:border-slate-700">
                                {status.trainNumber}
                            </span>
                            <span className={clsx("flex items-center gap-1.5 text-sm font-semibold", statusConfig.color)}>
                                <StatusIcon className="w-4 h-4" />
                                {statusConfig.text}
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{status.trainName}</h2>
                        <div className="flex items-center gap-2 mt-3 text-slate-500 dark:text-slate-400 text-sm">
                            <Clock className="w-4 h-4" />
                            <span>Updated {status.lastUpdated}</span>
                        </div>
                    </div>

                    <div className="flex-shrink-0">
                        <div className="flex flex-col items-end gap-1">
                            <span className="text-sm font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Current Location</span>
                            <div className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-slate-100">
                                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                {status.currentStation.name}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up delay-100">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md dark:shadow-slate-900/50 transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <MapPin className="w-24 h-24 text-blue-600 dark:text-blue-400 transform translate-x-4 -translate-y-4" />
                    </div>
                    <div className="relative z-10 transition-colors">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">Current Station Status</p>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white tabular-nums">{status.currentStation.arrivalTime}</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-1 uppercase tracking-wide">Last Arrival</p>
                            </div>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-slate-800 dark:text-white tabular-nums">{status.currentStation.departureTime}</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-1 uppercase tracking-wide">Departure</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md dark:shadow-slate-900/50 transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Navigation className="w-24 h-24 text-indigo-600 dark:text-indigo-400 transform translate-x-4 -translate-y-4" />
                    </div>
                    <div className="relative z-10">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4 flex items-center justify-between">
                            <span>Next Station</span>
                            <span className="text-xs bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800 px-2 py-1 rounded-full font-bold">
                                {status.nextStation.distance}
                            </span>
                        </p>
                        <div className="mb-2">
                            <p className="text-xl font-bold text-slate-900 dark:text-white line-clamp-1" title={status.nextStation.name}>
                                {status.nextStation.name}
                            </p>
                            <p className="text-sm text-slate-400 dark:text-slate-500">{status.nextStation.code}</p>
                        </div>
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
                            <span className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold">ETA</span>
                            <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{status.nextStation.arrivalTime}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatusDisplay;
