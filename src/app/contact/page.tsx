import { Mail, MapPin, Phone } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ContactPage() {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-primary text-white py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Hubungi Kami</h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Hubungi tim kami untuk pertanyaan dan dukungan.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Info */}
                        <ScrollReveal width="100%" direction="left">
                            <div>
                                <h2 className="text-3xl font-bold text-primary mb-8">Hubungi Kami</h2>

                                <div className="space-y-8">
                                    <div className="flex items-start">
                                        <div className="bg-blue-50 p-3 rounded-lg mr-4 text-primary">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-2">Kantor Pusat (Malang)</h3>
                                            <p className="text-gray-600">
                                                Ruko Centra Niaga Ijen H1/6, Jl. I.R Rais, Tanjungrejo, Sukun, Kota Malang.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-blue-50 p-3 rounded-lg mr-4 text-primary">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-2">Kantor Cabang (Gresik)</h3>
                                            <p className="text-gray-600">
                                                Jl. Kalimantan No. 137, Wonorejo, Yosowilangun, GKB, Gresik.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-orange-50 p-3 rounded-lg mr-4 text-secondary">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-2">Email Kami</h3>
                                            <p className="text-gray-600">ptlakudayakinetikindonesia@kuyakini.co.id</p>
                                            <p className="text-gray-600">kuyakinidiklat@kuyakini.co.id</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-orange-50 p-3 rounded-lg mr-4 text-secondary">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-2">Telepon Kami</h3>
                                            <p className="text-gray-600">+62 8785 6291 665</p>
                                            <p className="text-gray-600">+62 8973 2062 39</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Map Placeholder */}
                        <ScrollReveal width="100%" direction="right" delay={0.2} fullHeight>
                            <div className="bg-gray-200 rounded-xl overflow-hidden h-96 lg:h-full relative">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-medium">
                                    {/* Embed Google Map here */}
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.196295353874!2d112.6198!3d-7.9812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNTgnNTIuMyJTIDExMsKwMzcnMTEuMyJF!5e0!3m2!1sen!2sid!4v1635000000000!5m2!1sen!2sid"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        className="grayscale hover:grayscale-0 transition-all duration-500"
                                    ></iframe>
                                </div>
                            </div>
                        </ScrollReveal>

                    </div>
                </div>
            </section>
        </div>
    );
}
