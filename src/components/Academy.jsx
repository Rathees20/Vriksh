import React from 'react';

const AcademyCard = ({ title, description, buttonText, color }) => (
  <div className={`p-8 rounded-3xl bg-white shadow-lg border-t-8 ${color === 'orange' ? 'border-[#FFAB40]' : color === 'blue' ? 'border-[#2196F3]' : 'border-[#9C27B0]'} flex flex-col items-center text-center transition-all hover:-translate-y-2`}>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-[#555555] mb-8 text-sm leading-relaxed">
      {description}
    </p>
    <button className={`mt-auto px-6 py-2 rounded-full text-white font-semibold transition-all ${color === 'orange' ? 'bg-[#FFAB40] hover:bg-orange-500' : color === 'blue' ? 'bg-[#2196F3] hover:bg-blue-600' : 'bg-[#9C27B0] hover:bg-purple-600'}`}>
      {buttonText}
    </button>
  </div>
);

const Academy = () => {
  return (
    <section className="py-20 bg-[#FFFDE7]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Image */}
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
                alt="Online Learning"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Right Side: Content */}
          <div>
            <h2 className="text-4xl font-bold text-[#4B0082] mb-6">Vriksh E-Academy</h2>
            <p className="text-[#555555] text-lg mb-10">
              Our e-portal is a super-app which enables students, teachers, parents, and schools to manage learning, tracking, and certification for students' holistic growth.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <AcademyCard
                title="Counseling"
                description="General counseling focuses on students' emotional, academic, and social wellbeing."
                buttonText="Learn More"
                color="orange"
              />
              <AcademyCard
                title="Training Programs"
                description="Interactive training modules to help teachers and parents understand student needs."
                buttonText="Our Programs"
                color="blue"
              />
              <AcademyCard
                title="Certificate Courses"
                description="Certified courses designed for students to master new skills and gain recognition."
                buttonText="View Courses"
                color="purple"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academy;
