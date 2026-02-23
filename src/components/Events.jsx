import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const EventCard = ({ title, date, location, image }) => (
    <div className="min-w-[300px] bg-white rounded-3xl overflow-hidden shadow-lg transition-all hover:shadow-xl group">
        <div className="h-48 overflow-hidden relative">
            <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-purple flex items-center gap-1">
                <Calendar size={12} />
                {date}
            </div>
        </div>
        <div className="p-6">
            <h3 className="font-bold text-lg mb-2 line-clamp-2">{title}</h3>
            <p className="text-text-muted text-sm mb-4">{location}</p>
            <button className="text-primary-purple font-bold text-sm flex items-center gap-2 group/btn">
                Book Now
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
            </button>
        </div>
    </div>
);

const Events = () => {
    const events = [
        {
            title: "Public Speaking Workshop for Kids",
            date: "Oct 25, 2024",
            location: "Bangalore, India",
            image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2070&auto=format&fit=crop"
        },
        {
            title: "Parenting in the Digital Age",
            date: "Nov 02, 2024",
            location: "Online / Zoom",
            image: "https://images.unsplash.com/photo-1536640712247-c7553edb4a6a?q=80&w=1925&auto=format&fit=crop"
        },
        {
            title: "Teacher Training: Mental Health First Aid",
            date: "Nov 15, 2024",
            location: "Delhi, India",
            image: "https://images.unsplash.com/photo-1544531585-9847b68c8c86?q=80&w=2070&auto=format&fit=crop"
        },
        {
            title: "Yoga & Mindfulness Retreat",
            date: "Dec 05, 2024",
            location: "Rishikesh, India",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1999&auto=format&fit=crop"
        }
    ];

    return (
        <section className="section-padding bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-bold text-text-dark mb-4">Upcoming Events</h2>
                        <p className="text-text-muted text-lg">
                            Join our interactive sessions designed to empower students, parents, and educators with practical life skills.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <button className="w-12 h-12 rounded-full border-2 border-primary-purple flex items-center justify-center text-primary-purple hover:bg-primary-purple hover:text-white transition-all">
                            <ChevronLeft size={24} />
                        </button>
                        <button className="w-12 h-12 rounded-full border-2 border-primary-purple flex items-center justify-center text-primary-purple hover:bg-primary-purple hover:text-white transition-all">
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                <div className="flex gap-8 overflow-x-auto pb-8 snap-x no-scrollbar">
                    {events.map((event, index) => (
                        <div key={index} className="snap-start">
                            <EventCard {...event} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative leaf/shape maybe? */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-accent-green/10 rounded-full blur-3xl"></div>
        </section>
    );
};

export default Events;
