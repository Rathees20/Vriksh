import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
          alt="People Learning" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade">
          Enriching Minds.<br />
          Strengthening Futures.
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
          Vriksh empowers students and individuals through quality education, 
          counselling, and skill development programs.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-white text-primary-purple px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-all shadow-2xl">
            Explore Programs
          </button>
        </div>
      </div>
      
      {/* Decorative Bottom Curve */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-cream">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,77.7,122.3,103.49,188.76,104.48,242.14,105.27,279.16,64.28,321.39,56.44Z"></path>
        </svg>
      </div>

      <style jsx>{`
        .fill-cream {
          fill: #FFFDE7;
        }
      `}</style>
    </section>
  );
};

export default Hero;
