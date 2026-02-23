import React from 'react';

const Contact = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 lg:px-12 max-w-[1240px]">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    {/* Left Column */}
                    <div className="space-y-10">
                        <h2 className="text-[3.5rem] lg:text-[4rem] font-bold text-black leading-tight">
                            Get in Touch with <br /> Vriksh
                        </h2>

                        <div className="space-y-6 text-gray-500 max-w-lg">
                            <p className="text-[1.1rem] leading-relaxed">
                                Looking for trusted counselling, impactful wellbeing programs,
                                or practical mental health learning? Vriksh partners with
                                individuals, institutions, and organisations to create real
                                emotional growth and lasting change.
                            </p>
                            <p className="text-[1.1rem] leading-relaxed">
                                From professional counselling and Vriksh E-Academy online
                                courses to institutional wellness programs and corporate EAP
                                solutions, we provide practical, evidence-based support that
                                truly makes a difference.
                            </p>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="w-full">
                        <h3 className="text-[1.75rem] font-bold text-black mb-10">
                            Start your journey with us Enriching Minds.
                        </h3>

                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 text-gray-700 placeholder:text-gray-400"
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 text-gray-700 placeholder:text-gray-400"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 text-gray-700 placeholder:text-gray-400"
                                />
                                <input
                                    type="text"
                                    placeholder="Location"
                                    className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 text-gray-700 placeholder:text-gray-400"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="relative">
                                    <select className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 appearance-none text-gray-400 bg-white">
                                        <option value="" disabled selected>Services interested in</option>
                                        <option>Counselling</option>
                                        <option>E-Academy</option>
                                        <option>Corporate Programs</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 scale-75">
                                        <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="relative">
                                    <select className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 appearance-none text-gray-400 bg-white">
                                        <option value="" disabled selected>How did you hear about us?</option>
                                        <option>Social Media</option>
                                        <option>Word of Mouth</option>
                                        <option>Search Engine</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 scale-75">
                                        <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <textarea
                                rows="6"
                                placeholder="Your message"
                                className="w-full px-4 py-3 rounded-md border border-gray-400 focus:outline-none focus:border-purple-600 text-gray-700 placeholder:text-gray-400 resize-none"
                            ></textarea>

                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="authorize"
                                    className="mt-1 w-6 h-6 rounded border-gray-400 text-purple-600 focus:ring-0 cursor-pointer"
                                />
                                <label htmlFor="authorize" className="text-[0.9rem] text-gray-500 leading-snug cursor-pointer">
                                    I authorize Vriksh Psychological Support Services to contact me with updates and notifications
                                </label>
                            </div>

                            <button className="bg-[#4c0b89] hover:bg-[#3b086b] text-white px-10 py-3 rounded-full font-medium text-lg transition-all">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
