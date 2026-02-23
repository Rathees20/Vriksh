import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-deep-purple text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
                    <div className="space-y-8">
                        <div className="flex items-center gap-2">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-purple font-bold text-2xl">
                                V
                            </div>
                            <span className="text-2xl font-bold tracking-tight">VRIKSH</span>
                        </div>
                        <p className="text-white/60 leading-relaxed">
                            Enriching minds and strengthening futures through holistic education and professional development.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-orange transition-all">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xl font-bold mb-8">Quick Links</h4>
                        <ul className="space-y-4 text-white/60">
                            <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">E-Portfolio</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Career Guidance</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xl font-bold mb-8">Services</h4>
                        <ul className="space-y-4 text-white/60">
                            <li><a href="#" className="hover:text-white transition-colors">Counselling</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Training Programs</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Wellness Schemes</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Corporate Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xl font-bold mb-8">Newsletter</h4>
                        <p className="text-white/60 mb-6">Stay updated with our latest events and programs.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 pr-14 focus:outline-none focus:border-accent-orange transition-all"
                            />
                            <button className="absolute right-2 top-2 bottom-2 w-12 rounded-full bg-accent-orange flex items-center justify-center hover:bg-orange-500 transition-all">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
                    <p>© 2024 Vriksh Foundations. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
