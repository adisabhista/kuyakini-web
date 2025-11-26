import { galleryItems, galleryCategories } from '@/lib/gallery-data';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function GalleryPage() {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header */}
            <section className="bg-primary text-white py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Galeri Kegiatan</h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Dokumentasi diklat, workshop, dan aktivitas perusahaan kami.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            {/* Gallery Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <ScrollReveal width="100%">
                    <GalleryGrid items={galleryItems} categories={galleryCategories} />
                </ScrollReveal>
            </section>
        </div>
    );
}
