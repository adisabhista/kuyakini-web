import TrainingCatalog from "@/components/products/TrainingCatalog";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function TrainingPage() {
    return (
        <div className="py-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal width="100%">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-primary mb-4">Program Diklat</h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Upgrade your professional skills with our accredited training programs.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal width="100%" delay={0.2}>
                    <TrainingCatalog />
                </ScrollReveal>
            </div>
        </div>
    );
}
