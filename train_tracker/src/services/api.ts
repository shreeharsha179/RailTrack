import type { TrainStatus, TrainSummary } from '../types';

// Mock Data
const MOCK_TRAINS: Record<string, TrainStatus> = {
    '12345': {
        trainNumber: '12345',
        trainName: 'Saraighat Express',
        startDate: '2023-11-25',
        currentStation: {
            code: 'HWH',
            name: 'Howrah Jn',
            arrivalTime: '15:55',
            departureTime: '16:05',
            halt: '10m',
            day: 1,
            distance: '0 km',
            platform: '9',
        },
        nextStation: {
            code: 'BWN',
            name: 'Barddhaman Jn',
            arrivalTime: '17:08',
            departureTime: '17:10',
            halt: '2m',
            day: 1,
            distance: '94 km',
            platform: '2',
        },
        status: 'ONT',
        delayMinutes: 0,
        lastUpdated: 'Now',
        currentLocationIndex: 0,
        route: [
            {
                code: 'HWH',
                name: 'Howrah Jn',
                arrivalTime: '15:55',
                departureTime: '16:05',
                halt: '10m',
                day: 1,
                distance: '0 km',
                platform: '9',
            },
            {
                code: 'BWN',
                name: 'Barddhaman Jn',
                arrivalTime: '17:08',
                departureTime: '17:10',
                halt: '2m',
                day: 1,
                distance: '94 km',
                platform: '2',
            },
            {
                code: 'BHP',
                name: 'Bolpur Shantiniketan',
                arrivalTime: '17:58',
                departureTime: '18:03',
                halt: '5m',
                day: 1,
                distance: '146 km',
                platform: '1',
            },
            {
                code: 'RPH',
                name: 'Rampurhat Jn',
                arrivalTime: '19:08',
                departureTime: '19:10',
                halt: '2m',
                day: 1,
                distance: '207 km',
                platform: '2',
            },
            {
                code: 'MLDT',
                name: 'Malda Town',
                arrivalTime: '21:30',
                departureTime: '21:40',
                halt: '10m',
                day: 1,
                distance: '331 km',
                platform: '4',
            }
        ],
    },
    '12056': {
        trainNumber: '12056',
        trainName: 'New Delhi - Dehradun Jan Shatabdi Express',
        startDate: '2023-11-25',
        currentStation: {
            code: 'MTC',
            name: 'Meerut City Jn',
            arrivalTime: '16:38',
            departureTime: '16:40',
            halt: '2m',
            day: 1,
            distance: '90 km',
            platform: '1'
        },
        nextStation: {
            code: 'MOZ',
            name: 'Muzaffarnagar',
            arrivalTime: '17:28',
            departureTime: '17:30',
            halt: '2m',
            day: 1,
            distance: '146 km',
            platform: '2'
        },
        status: 'DLY',
        delayMinutes: 15,
        lastUpdated: '5 mins ago',
        currentLocationIndex: 1,
        route: [
            {
                code: 'NDLS',
                name: 'New Delhi',
                arrivalTime: '15:20',
                departureTime: '15:20',
                halt: '--',
                day: 1,
                distance: '0 km',
                platform: '10',
            },
            {
                code: 'MTC',
                name: 'Meerut City Jn',
                arrivalTime: '16:38',
                departureTime: '16:40',
                halt: '2m',
                day: 1,
                distance: '90 km',
                platform: '1',
            },
            {
                code: 'MOZ',
                name: 'Muzaffarnagar',
                arrivalTime: '17:28',
                departureTime: '17:30',
                halt: '2m',
                day: 1,
                distance: '146 km',
            },
            {
                code: 'TPZ',
                name: 'Tapri Jn',
                arrivalTime: '18:18',
                departureTime: '18:20',
                halt: '2m',
                day: 1,
                distance: '198 km',
            },
            {
                code: 'DDN',
                name: 'Dehradun',
                arrivalTime: '21:10',
                departureTime: '--',
                halt: '--',
                day: 1,
                distance: '305 km',
            }
        ],
    }
};

export const fetchTrainStatus = async (trainNumber: string): Promise<TrainStatus> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const train = MOCK_TRAINS[trainNumber];
            if (train) {
                resolve(train);
            } else {
                // Fallback for demo purposes if number not found in strict mock
                // Create a generic mock if needed, or just reject
                reject({ message: 'Train not found. Try 12345 or 12056 for demo.', code: 'NOT_FOUND' });
            }
        }, 1500); // Simulate network delay
    });
};

const MOCK_STATION_TRAINS: TrainSummary[] = [
    {
        trainNumber: '12345',
        trainName: 'Saraighat Express',
        source: 'HWH',
        destination: 'GHY',
        departureTime: '15:55',
        arrivalTime: '09:40',
        duration: '17h 45m',
        days: ['Daily']
    },
    {
        trainNumber: '12056',
        trainName: 'Jan Shatabdi',
        source: 'NDLS',
        destination: 'DDN',
        departureTime: '15:20',
        arrivalTime: '21:10',
        duration: '5h 50m',
        days: ['Daily']
    },
    {
        trainNumber: '12301',
        trainName: 'Rajdhani Express',
        source: 'HWH',
        destination: 'NDLS',
        departureTime: '16:50',
        arrivalTime: '10:00',
        duration: '17h 10m',
        days: ['M', 'T', 'W', 'T', 'F', 'S']
    }
];

export const getTrainsBetweenStations = async (source: string, destination: string): Promise<TrainSummary[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // For demo, just return all mock trains if inputs are provided, or filter roughly
            // In a real app, this would query an API
            if (source && destination) {
                resolve(MOCK_STATION_TRAINS);
            } else {
                resolve([]);
            }
        }, 1000);
    });
};
