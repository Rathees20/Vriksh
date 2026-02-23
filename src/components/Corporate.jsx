import React from 'react';

const Corporate = () => {
    return (
        <section className="section-padding bg-white">
            <div className="container mx-auto px-4">
                <div className="bg-primary-purple rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
                    {/* Decorative Background Mesh */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-orange rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
                    </div>

                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">Corporate Institutions</h2>
                            <p className="text-xl text-white/80 mb-10 leading-relaxed">
                                Empower your workforce with our tailored corporate wellness and training programs. We help organizations build a culture of well-being and productivity.
                            </p>
                            <button className="bg-accent-orange hover:bg-orange-500 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl">
                                Learn More
                            </button>
                        </div>

                        <div className="grid gap-6">
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all group">
                                <div className="flex justify-between items-start mb-6">
                                    <h3 className="text-2xl font-bold uppercase tracking-tight">Executive Coaching</h3>
                                    <span className="text-accent-orange font-bold text-4xl opacity-50">01</span>
                                </div>
                                <p className="text-white/70 mb-8">
                                    One-on-one leadership development and emotional intelligence training for executives.
                                </p>
                                <div className="w-10 h-10 rounded-full bg-white text-primary-purple flex items-center justify-center group-hover:bg-accent-orange group-hover:text-white transition-all cursor-pointer">
                                    →
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all group">
                                <div className="flex justify-between items-start mb-6">
                                    <h3 className="text-2xl font-bold uppercase tracking-tight">Team Building</h3>
                                    <span className="text-accent-orange font-bold text-4xl opacity-50">02</span>
                                </div>
                                <p className="text-white/70 mb-8">
                                    Interactive workshops designed to improve communication, trust, and collaboration.
                                </p>
                                <div className="w-10 h-10 rounded-full bg-white text-primary-purple flex items-center justify-center group-hover:bg-accent-orange group-hover:text-white transition-all cursor-pointer">
                                    →
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Corporate;
