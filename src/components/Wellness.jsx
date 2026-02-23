import React, { useState } from 'react';

const Wellness = () => {
    const [target, setTarget] = useState('School');

    return (
        <section className="section-padding bg-cream">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="rounded-[4rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop"
                                alt="Students Program"
                                className="w-full aspect-square object-cover"
                            />
                        </div>
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-orange/20 rounded-full blur-3xl z-[-1]"></div>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold text-primary-purple mb-6">Vriksh Institution Wellness Program</h2>
                        <p className="text-text-muted text-lg mb-10">
                            We bring holistic wellness directly to your institution. Our program is designed to integrate seamlessly into the academic calendar, promoting a culture of health and happiness.
                        </p>

                        <div className="flex gap-4 mb-12">
                            <button
                                onClick={() => setTarget('School')}
                                className={`flex-1 py-4 rounded-2xl font-bold border-2 transition-all ${target === 'School' ? 'border-primary-purple bg-primary-purple text-white' : 'border-primary-purple/20 text-primary-purple hover:bg-primary-purple/5'}`}
                            >
                                Schools
                            </button>
                            <button
                                onClick={() => setTarget('College')}
                                className={`flex-1 py-4 rounded-2xl font-bold border-2 transition-all ${target === 'College' ? 'border-primary-purple bg-primary-purple text-white' : 'border-primary-purple/20 text-primary-purple hover:bg-primary-purple/5'}`}
                            >
                                Colleges
                            </button>
                        </div>

                        <div className="space-y-6 mb-12">
                            <div className="p-6 bg-white rounded-3xl shadow-sm border border-black/5 flex items-center gap-6">
                                <div className="w-16 h-16 rounded-2xl bg-primary-purple/10 flex items-center justify-center text-primary-purple text-2xl font-bold">
                                    01
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Integrated Wellness Tracks</h4>
                                    <p className="text-text-muted text-sm italic">Focusing on mental and physical health</p>
                                </div>
                            </div>
                            <div className="p-6 bg-white rounded-3xl shadow-sm border border-black/5 flex items-center gap-6">
                                <div className="w-16 h-16 rounded-2xl bg-accent-orange/10 flex items-center justify-center text-accent-orange text-2xl font-bold">
                                    02
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Workshops & Assessments</h4>
                                    <p className="text-text-muted text-sm italic">Regular checkups and interactive learning</p>
                                </div>
                            </div>
                        </div>

                        <p className="text-sm font-bold text-text-muted mb-6 uppercase tracking-widest">Our Partners</p>
                        <div className="flex flex-wrap gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all">
                            {/* Replace with real logos eventually */}
                            <div className="h-8 w-24 bg-text-dark/20 rounded-md"></div>
                            <div className="h-8 w-24 bg-text-dark/20 rounded-md"></div>
                            <div className="h-8 w-32 bg-text-dark/20 rounded-md"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Wellness;
