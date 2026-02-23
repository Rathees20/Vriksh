import React, { useState } from 'react';

const Counselling = () => {
    const [activeTab, setActiveTab] = useState('Stress & Anxiety');

    const tabs = [
        'Stress & Anxiety',
        'Career Guidance',
        'Behavioral Issues',
        'Academic Pressure',
        'Family Counseling'
    ];

    return (
        <section className="section-padding bg-deep-purple text-white relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Counseling Services</h2>
                    <div className="w-24 h-1 bg-accent-orange mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-full font-semibold transition-all ${activeTab === tab
                                    ? 'bg-white text-deep-purple'
                                    : 'bg-white/10 text-white hover:bg-white/20'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-[3rem] p-8 md:p-12 border border-white/10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="rounded-[2rem] overflow-hidden aspect-video shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop"
                                alt="Counseling Session"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold mb-6">Counseling for {activeTab}</h3>
                            <p className="text-lg text-white/80 mb-8 leading-relaxed">
                                Our expert counselors provide a safe and supportive environment for students to share their concerns. We use evidence-based approaches to help individuals navigate challenges and build resilience.
                            </p>
                            <ul className="space-y-4 mb-10">
                                {['One-on-one sessions', 'Expert counselors', 'Complete confidentiality', 'Ongoing support'].map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-accent-green flex items-center justify-center text-white text-xs">✓</div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <button className="bg-white text-deep-purple px-8 py-3 rounded-full font-bold hover:bg-accent-orange hover:text-white transition-all">
                                Book a Session
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Counselling;
