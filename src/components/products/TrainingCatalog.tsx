'use client';

import { useState } from 'react';
import { trainings } from '@/lib/data';
import { CheckCircle } from 'lucide-react';

const TrainingCatalog = () => {
    const [filter, setFilter] = useState<'all' | 'v-class' | 'offline'>('all');

    const filteredTrainings = filter === 'all'
        ? trainings
        : trainings.filter(t => t.type === filter);

    return (
        <div>
            {/* Tabs */}
            <div className="flex justify-center mb-12">
                <div className="inline-flex bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${filter === 'all' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        All Programs
                    </button>
                    <button
                        onClick={() => setFilter('v-class')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${filter === 'v-class' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        V-Class (Virtual)
                    </button>
                    <button
                        onClick={() => setFilter('offline')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${filter === 'offline' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Tatap Muka (Offline)
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredTrainings.map((training) => (
                    <div key={training.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                        {/* Header with Logos */}
                        <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-end space-x-2">
                            {/* Placeholder for Logos */}
                            {training.logos_array.map((logo, idx) => (
                                <div key={idx} className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center text-xs text-gray-500">
                                    L{idx + 1}
                                </div>
                            ))}
                        </div>

                        <div className="p-6 flex-grow">
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${training.type === 'v-class' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                                    }`}>
                                    {training.type === 'v-class' ? 'Virtual Class' : 'Offline'}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-primary mb-3">
                                {training.title}
                            </h3>

                            <p className="text-gray-600 text-sm mb-6">
                                {training.description}
                            </p>

                            <div className="flex items-center text-sm text-gray-500 mb-6">
                                <CheckCircle size={16} className="text-green-500 mr-2" />
                                <span>Certified by BNSP & KAN</span>
                            </div>
                        </div>

                        <div className="p-6 pt-0 mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                            <div></div>
                            <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
                                Register Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div >
    );
};

export default TrainingCatalog;
