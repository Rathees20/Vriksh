import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Academy from './components/Academy'
import Events from './components/Events'
import Counselling from './components/Counselling'
import Wellness from './components/Wellness'
import Corporate from './components/Corporate'
import WhyVriksh from './components/WhyVriksh'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <Hero />
                <div id="academy">
                    <Academy />
                </div>
                <div id="events">
                    <Events />
                </div>
                <div id="counselling">
                    <Counselling />
                </div>
                <div id="wellness">
                    <Wellness />
                </div>
                <div id="corporate">
                    <Corporate />
                </div>
                <WhyVriksh />
                <Testimonials />
                <div id="contact">
                    <Contact />
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default App
