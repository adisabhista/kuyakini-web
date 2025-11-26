import Link from 'next/link';
import { BookOpen, Briefcase, Monitor } from 'lucide-react';

const ServicePillars = () => {
    const pillars = [
        {
            id: 'training',
            title: 'Program Diklat',
            description: 'Comprehensive training programs including Internal Auditor, Forensic Auditor, and GCG certifications.',
            icon: <BookOpen size={48} />,
            link: '/products/training',
            color: 'bg-blue-50',
            iconColor: 'text-blue-600',
        },
        {
            id: 'consulting',
            title: 'Jasa Konsultasi',
            description: 'Expert consulting in Finance, Risk Management, SPI, Psychology, and IT.',
            icon: <Briefcase size={48} />,
            link: '/products/consulting',
            color: 'bg-orange-50',
            iconColor: 'text-orange-600',
        },
        {
            id: 'it',
            title: 'Sistem Teknologi & Informasi',
            description: 'Implementation of advanced IT systems to streamline your business operations.',
            icon: <Monitor size={48} />,
            link: '/products/it-systems',
            color: 'bg-indigo-50',
            iconColor: 'text-indigo-600',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Core Services</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Empowering your business through three main pillars of excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((pillar) => (
                        <div
                            key={pillar.id}
                            className={`rounded-xl p-8 transition-all duration-300 hover:shadow-xl border border-gray-100 group ${pillar.color}`}
                        >
                            <div className={`mb-6 ${pillar.iconColor}`}>
                                {pillar.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">
                                {pillar.title}
                            </h3>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                {pillar.description}
                            </p>
                            <Link
                                href={pillar.link}
                                className="inline-flex items-center font-semibold text-secondary hover:text-primary transition-colors"
                            >
                                View Detail
                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicePillars;
