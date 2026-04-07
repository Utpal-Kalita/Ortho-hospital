import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const servicesList = [
    {
        icon: "accessibility_new",
        title: "Joint Replacement Surgery",
        description: "Advanced minimally-invasive knee, hip and shoulder replacement for lasting pain relief and improved mobility."
    },
    {
        icon: "personal_injury",
        title: "Spine Surgery",
        description: "Expert spinal care from disc herniation and sciatica to complex deformity correction and spinal fusion."
    },
    {
        icon: "sports_gymnastics",
        title: "Sports Medicine & Arthroscopy",
        description: "Specialized arthroscopic procedures and sports injury rehabilitation to get you back in peak condition."
    },
    {
        icon: "emergency",
        title: "Trauma & Fracture Care",
        description: "24/7 emergency orthopedic care with state-of-the-art fixation techniques for all types of fractures."
    },
    {
        icon: "child_care",
        title: "Pediatric Orthopedics",
        description: "Expert orthopedic care tailored for children, specializing in congenital disorders, scoliosis, and growth-plate injuries."
    },
    {
        icon: "physical_therapy",
        title: "Physiotherapy & Rehabilitation",
        description: "Comprehensive post-surgical and injury rehabilitation programs to restore full function and independence."
    }
];

const faqs = [
    {
        q: "What is minimally invasive joint replacement?",
        a: "Minimally invasive joint replacement uses smaller incisions compared to traditional surgery, resulting in less tissue damage, reduced blood loss, shorter hospital stays, and faster recovery. Patients can often walk on the same day of surgery."
    },
    {
        q: "How long does recovery from spine surgery take?",
        a: "Recovery depends on the procedure. Simple discectomies may allow return to light activity in 2–4 weeks. Complex spinal fusions may require 3–6 months for full recovery. Our physiotherapy team supports you throughout the entire process."
    },
    {
        q: "Do you offer physiotherapy after surgery?",
        a: "Yes, we provide comprehensive in-house physiotherapy and rehabilitation services. Our dedicated physiotherapists create personalized recovery plans starting from the first day after surgery."
    },
    {
        q: "When should children be evaluated for orthopedic conditions?",
        a: "Children should be evaluated if they have limping, pain, unusual gait, scoliosis, or any concern about bone and joint development. Early detection ensures the best outcomes with minimally invasive treatment options."
    }
];

export default function Services() {
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="py-14 sm:py-16 md:py-24 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-4 sm:mb-6">Our Specialized Orthopedic Services</h2>
                    <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-600">
                        Comprehensive orthopedic care with advanced technology and expert surgeons dedicated to restoring your mobility and quality of life.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-12 sm:py-16 bg-background-light">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {servicesList.map((service, index) => (
                            <div key={index} className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-5 sm:mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-2xl sm:text-3xl">{service.icon}</span>
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
                                <p className="text-slate-600 mb-5 sm:mb-6 text-sm sm:text-base leading-relaxed">
                                    {service.description}
                                </p>
                                <Link to="/contact" className="inline-flex items-center text-primary font-bold text-sm hover:underline">
                                    Consult Doctor <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                        <p className="text-slate-600 text-sm sm:text-base">Find answers to common questions about our procedures and treatments.</p>
                    </div>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <details
                                key={index}
                                className="group bg-background-light rounded-xl overflow-hidden"
                                open={openFaq === index}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setOpenFaq(openFaq === index ? -1 : index);
                                }}
                            >
                                <summary className="flex cursor-pointer items-center justify-between p-4 sm:p-6 text-slate-900 hover:bg-slate-100 transition-colors">
                                    <span className="font-semibold">{faq.q}</span>
                                    <span className={`material-symbols-outlined transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>expand_more</span>
                                </summary>
                                {openFaq === index && (
                                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-slate-600 leading-relaxed text-sm sm:text-base">
                                        {faq.a}
                                    </div>
                                )}
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary rounded-2xl p-6 sm:p-10 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 sm:mb-6 relative z-10">Need a consultation? Book your slot today.</h2>
                        <p className="text-secondary mb-8 sm:mb-10 text-base sm:text-lg relative z-10 opacity-90">Our specialists are ready to help you move freely and live pain-free.</p>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center relative z-10">
                            <Link to="/contact">
                                <button className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-amber-600 transition-colors shadow-lg">
                                    Schedule Appointment
                                </button>
                            </Link>
                            <Link to="/contact">
                                <button className="w-full sm:w-auto border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-white/10 transition-colors">
                                    Contact Support
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
