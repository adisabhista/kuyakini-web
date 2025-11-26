import ConsultingGrid from "@/components/products/ConsultingGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ConsultingPage() {
    return (
        <div className="py-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal width="100%">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-primary mb-4">Jasa Konsultasi</h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Professional consulting services to drive your business forward.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal width="100%" delay={0.2}>
                    <ConsultingGrid />
                </ScrollReveal>
            </div>
        </div>
    );
}
