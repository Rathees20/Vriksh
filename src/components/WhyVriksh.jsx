import React from 'react';
import { ShieldCheck, Users, Globe, Headphones, BarChart } from 'lucide-react';

const WhyVriksh = () => {
    const reasons = [
        {
            title: "Qualified Experts",
            icon: <Users className="text-primary-purple" size={32} />,
            bg: "bg-white"
        },
        {
            title: "Secure & Confidential",
            icon: <ShieldCheck className="text-accent-orange" size={32} />,
            bg: "bg-accent-orange/10"
        },
        {
            title: "Step-by-Step Guidance",
            icon: <Globe className="text-accent-blue" size={32} />,
            bg: "bg-white"
        },
        {
            title: "24/7 Priority Support",
            icon: <Headphones className="text-accent-purple" size={32} />,
            bg: "bg-accent-purple/10"
        },
        {
            title: "Data-Driven Insights",
            icon: <BarChart className="text-accent-green" size={32} />,
            bg: "bg-white"
        }
    ];

    return (
        <section className="section-padding bg-cream">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-primary-purple mb-4">Why Vriksh?</h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        We are committed to providing the most effective and accessible mental wellness solutions.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-6">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className={`flex flex-col items-center justify-center p-8 rounded-[2.5rem] min-w-[200px] flex-1 shadow-sm transition-all hover:shadow-md border border-black/5 ${reason.bg}`}
                        >
                            <div className="mb-6">{reason.icon}</div>
                            <h3 className="font-bold text-center text-text-dark whitespace-nowrap">{reason.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyVriksh;
