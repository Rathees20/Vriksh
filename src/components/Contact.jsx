import React from 'react';

const Contact = () => {
    return (
        <section className="section-padding bg-white">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-5xl font-bold text-primary-purple mb-8">Get in Touch with Vriksh</h2>
                        <p className="text-xl text-text-muted mb-12 max-w-md">
                            Whether you're a student, parent, or institution, we're here to help you grow. Reach out to us for any queries.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-primary-purple/10 flex items-center justify-center text-primary-purple">
                                    📧
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Email Us</h4>
                                    <p className="text-text-muted">contact@vriksh.org</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-accent-orange/10 flex items-center justify-center text-accent-orange">
                                    📞
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Call Us</h4>
                                    <p className="text-text-muted">+91 98765 43210</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-cream rounded-[3rem] p-8 md:p-12 shadow-2xl border border-black/5">
                        <h3 className="text-2xl font-bold mb-8">Start your journey with a life-altering breakthrough.</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-text-muted">Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-white border-0 rounded-2xl p-4 focus:ring-2 focus:ring-primary-purple outline-none shadow-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-text-muted">Email</label>
                                    <input type="email" placeholder="john@example.com" className="w-full bg-white border-0 rounded-2xl p-4 focus:ring-2 focus:ring-primary-purple outline-none shadow-sm" />
                                </div>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-text-muted">Phone Number</label>
                                    <input type="tel" placeholder="+91 1234567890" className="w-full bg-white border-0 rounded-2xl p-4 focus:ring-2 focus:ring-primary-purple outline-none shadow-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-text-muted">Subject</label>
                                    <select className="w-full bg-white border-0 rounded-2xl p-4 focus:ring-2 focus:ring-primary-purple outline-none shadow-sm appearance-none cursor-pointer">
                                        <option>General Inquiry</option>
                                        <option>Counselling</option>
                                        <option>Corporate Program</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-text-muted">Message</label>
                                <textarea rows="4" placeholder="How can we help you?" className="w-full bg-white border-0 rounded-2xl p-4 focus:ring-2 focus:ring-primary-purple outline-none shadow-sm resize-none"></textarea>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="checkbox" id="terms" className="w-5 h-5 rounded border-0 bg-white text-primary-purple focus:ring-0" />
                                <label htmlFor="terms" className="text-sm text-text-muted">I agree to the privacy policy and terms of service.</label>
                            </div>
                            <button className="w-full bg-primary-purple hover:bg-secondary-purple text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg">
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
