import Link from 'next/link';
import { BookOpen, Briefcase, Monitor, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ProductsPage() {
    return (
        <div className="py-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal width="100%">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-primary mb-4">Produk & Layanan Kami</h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Jelajahi rangkaian layanan komprehensif kami yang dirancang untuk meningkatkan kinerja bisnis Anda.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 gap-12">
                    {/* Training Card */}
                    <ScrollReveal width="100%" direction="left">
                        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row hover:shadow-xl transition-shadow">
                            <div className="md:w-1/3 bg-blue-600 p-12 flex items-center justify-center text-white">
                                <BookOpen size={80} />
                            </div>
                            <div className="p-8 md:p-12 md:w-2/3 flex flex-col justify-center">
                                <h2 className="text-3xl font-bold text-primary mb-4">Program Diklat (Training)</h2>
                                <p className="text-gray-600 mb-6 text-lg">
                                    Tingkatkan keterampilan tim Anda dengan program pelatihan bersertifikat kami. Kami menawarkan mode Kelas Virtual (V-Class) dan Offline untuk fleksibilitas maksimal.
                                </p>
                                <ul className="space-y-2 mb-8 text-gray-600">
                                    <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Sertifikasi Auditor Internal</li>
                                    <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Sertifikasi Auditor Forensik</li>
                                    <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Good Corporate Governance (GCG)</li>
                                </ul>
                                <div>
                                    <Link href="/products/training" className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors">
                                        Lihat Katalog Pelatihan <ArrowRight className="ml-2" size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Consulting Card */}
                    <ScrollReveal width="100%" direction="right" delay={0.2}>
                        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row hover:shadow-xl transition-shadow">
                            <div className="md:w-1/3 bg-orange-500 p-12 flex items-center justify-center text-white md:order-last">
                                <Briefcase size={80} />
                            </div>
                            <div className="p-8 md:p-12 md:w-2/3 flex flex-col justify-center">
                                <h2 className="text-3xl font-bold text-primary mb-4">Jasa Konsultasi (Consulting)</h2>
                                <p className="text-gray-600 mb-6 text-lg">
                                    Saran ahli untuk menavigasi tantangan bisnis yang kompleks. Konsultan kami membawa pengalaman bertahun-tahun di berbagai bidang.
                                </p>
                                <ul className="space-y-2 mb-8 text-gray-600">
                                    <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Manajemen Keuangan & Akuntansi</li>
                                    <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Manajemen Risiko & GCG</li>
                                    <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Konsultasi SPI (Satuan Pengawas Internal)</li>
                                </ul>
                                <div>
                                    <Link href="/products/consulting" className="inline-flex items-center text-orange-600 font-bold hover:text-orange-800 transition-colors">
                                        Lihat Layanan Konsultasi <ArrowRight className="ml-2" size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* IT Systems Card */}
                    <ScrollReveal width="100%" direction="left" delay={0.4}>
                        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row hover:shadow-xl transition-shadow">
                            <div className="md:w-1/3 bg-indigo-600 p-12 flex items-center justify-center text-white">
                                <Monitor size={80} />
                            </div>
                            <div className="p-8 md:p-12 md:w-2/3 flex flex-col justify-center">
                                <h2 className="text-3xl font-bold text-primary mb-4">Sistem Teknologi & Informasi</h2>
                                <p className="text-gray-600 mb-6 text-lg">
                                    Modernisasi operasi Anda dengan solusi TI mutakhir kami. Kami menerapkan sistem yang kuat yang disesuaikan dengan kebutuhan bisnis Anda.
                                </p>
                                <div>
                                    <Link href="/products/it-systems" className="inline-flex items-center text-indigo-600 font-bold hover:text-indigo-800 transition-colors">
                                        Pelajari Lebih Lanjut <ArrowRight className="ml-2" size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
}
