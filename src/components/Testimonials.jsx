import React from 'react';
import { Star } from 'lucide-react';

const TestimonialCard = ({ name, role, text, rating, image }) => (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-black/5 flex flex-col h-full transition-all hover:-translate-y-1">
        <div className="flex gap-1 mb-6">
            {[...Array(rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-accent-orange text-accent-orange" />
            ))}
        </div>
        <p className="text-text-muted mb-8 italic flex-grow">"{text}"</p>
        <div className="flex items-center gap-4 pt-6 border-t border-black/5">
            <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>
            <div>
                <h4 className="font-bold text-text-dark">{name}</h4>
                <p className="text-xs text-text-muted">{role}</p>
            </div>
        </div>
    </div>
);

const Testimonials = () => {
    const testimonials = [
        {
            name: "Aniket P.",
            role: "Class 12 Student",
            text: "Vriksh's career counselling helped me find my passion and choose the right university. Their experts are amazing!",
            rating: 5,
            image: "https://i.pravatar.cc/150?u=aniket"
        },
        {
            name: "Dr. Meera S.",
            role: "Parent of 2 students",
            text: "The e-academy is a game changer. I can now track my children's progress and support their mental health effectively.",
            rating: 5,
            image: "https://i.pravatar.cc/150?u=meera"
        },
        {
            name: "Rahul K.",
            role: "Corporate Manager",
            text: "The executive coaching sessions have significantly improved our team's productivity and mental well-being.",
            rating: 5,
            image: "https://i.pravatar.cc/150?u=rahul"
        }
    ];

    return (
        <section className="section-padding bg-cream overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="mb-12 flex items-end justify-between">
                    <h2 className="text-4xl font-bold text-text-dark max-w-md">
                        Trusted by Individuals, Institutions & Professionals
                    </h2>
                    <div className="hidden md:flex gap-4">
                        <button className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-text-dark hover:bg-primary-purple hover:text-white transition-all">←</button>
                        <button className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-text-dark hover:bg-primary-purple hover:text-white transition-all">→</button>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <TestimonialCard key={i} {...t} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
