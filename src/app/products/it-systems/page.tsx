

import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ITSystemsPage() {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-indigo-900 text-white py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Sistem Teknologi & Informasi</h1>
                        <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
                            Modernisasi operasi bisnis Anda dengan solusi TI canggih kami.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-center min-h-[400px]">
                        <ScrollReveal width="100%">
                            <p className="text-xl text-gray-600 mb-8 text-center max-w-2xl mx-auto">
                                Kami menyediakan solusi TI komprehensif yang disesuaikan dengan kebutuhan bisnis Anda.
                                Hubungi kami untuk mendiskusikan bagaimana kami dapat membantu Anda memodernisasi operasi Anda.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal width="100%" delay={0.2} className="text-center">
                            <a
                                href="https://api.whatsapp.com/send/?phone=087856291665&text&type=phone_number&app_absent=0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-md font-bold hover:bg-indigo-700 transition-colors"
                            >
                                Konsultasi dengan Ahli TI Kami
                            </a>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </div>
    );
}
