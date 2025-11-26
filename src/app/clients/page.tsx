import Image from 'next/image';
import { stats } from '@/lib/data';
import CountUp from '@/components/ui/CountUp';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ClientsPage() {
    const clients = [
        { name: 'Pertamina', logo: '/images/clients/pertamina.png' },
        { name: 'PPI', logo: '/images/clients/ppi.png' },
        { name: 'KML Food', logo: '/images/clients/kml.png' },
        { name: 'KIG', logo: '/images/clients/kig.png' },
        { name: 'Swadaya Graha', logo: '/images/clients/swadaya.png' },
        { name: 'SIER', logo: '/images/clients/sier.png' },
        { name: 'Petrokimia Kayaku', logo: '/images/clients/petrokimia-kayaku.png' },
        { name: 'PON', logo: '/images/clients/pon.png' },
        { name: 'PNK', logo: '/images/clients/pnk.png' },
        { name: 'Pelindo III', logo: '/images/clients/pelindo3.png' },
        { name: 'RS Petrokimia Gresik', logo: '/images/clients/rs-petrokimia.png' },
        { name: 'PCS', logo: '/images/clients/pcs.png' },
        { name: 'Petrokimia Gresik', logo: '/images/clients/petrokimia-gresik.png' },
        { name: 'Petrosida Gresik', logo: '/images/clients/petrosida.png' },
        { name: 'Petro Graha Medika', logo: '/images/clients/petro-graha-medika.png' },
        { name: 'RS Katolik Budi Rahayu', logo: '/images/clients/rs-budi-rahayu.png' },
        { name: 'RS Panti Waluya', logo: '/images/clients/rs-panti-waluya.png' },
        { name: 'RS Fathma Medika', logo: '/images/clients/rs-fathma-medika.png' },
        { name: 'RSUD Kanjuruhan', logo: '/images/clients/rsud-kanjuruhan.png' },
        { name: 'RS PHC Surabaya', logo: '/images/clients/rs-phc-surabaya.png' },
        { name: 'Perumda Tugu Tirta', logo: '/images/clients/tugu-tirta.png' },
        { name: 'Perumda Giri Tirta', logo: '/images/clients/giri-tirta-new.png' },
        { name: 'RSMZ', logo: '/images/clients/rsmz-new.png' },
        { name: 'IMR Hospital', logo: '/images/clients/imr-hospital.png' },
        { name: 'RSUP Fatmawati', logo: '/images/clients/rsup-fatmawati.png' },
        { name: 'PDAM Kabupaten Sampang', logo: '/images/clients/pdam-sampang.png' },
        { name: 'PDAM Surya Sembada Surabaya', logo: '/images/clients/pdam-surabaya.png' },
        { name: 'PT. Air Minum Tabalong Bersinar', logo: '/images/clients/pdam-tabalong.png' },
        { name: 'PDAM Kota Padang', logo: '/images/clients/pdam-padang.png' },
        { name: 'Tirta Sewakadarma', logo: '/images/clients/pdam-denpasar.png' },
        { name: 'USG', logo: '/images/clients/usg.png' },
        { name: 'SILOG', logo: '/images/clients/silog.png' },
        { name: 'PTPN XII', logo: '/images/clients/ptpn12.png' },
        { name: 'PTPN XI', logo: '/images/clients/ptpn11.png' },
        { name: 'PTPN II', logo: '/images/clients/ptpn2.png' },
        { name: 'Rolas Nusantara Medika', logo: '/images/clients/rolas-nusantara-medika.png' },
        { name: 'IHC Nusantara Sebelas Medika', logo: '/images/clients/nusantara-sebelas-medika.png' },
        { name: 'Aneka Jasa Grhadika', logo: '/images/clients/aneka-jasa-grhadika.png' },
        { name: 'PG Rajawali I', logo: '/images/clients/pg-rajawali-1.png' },
        { name: 'Politeknik Negeri Ketapang', logo: '/images/clients/politeknik-negeri-ketapang.png' },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <section className="bg-primary text-white py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Klien Kami</h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Dipercaya oleh organisasi terkemuka di berbagai industri.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            {/* Clients Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center">
                        {clients.map((client, index) => (
                            <ScrollReveal key={index} width="100%" delay={index * 0.1}>
                                <div className="w-40 h-40 relative grayscale hover:grayscale-0 transition-all duration-300 flex items-center justify-center p-4 bg-gray-50 rounded-lg border border-gray-100 hover:shadow-md">
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={client.logo}
                                            alt={client.name}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section (Reused from Home) */}
            <section className="bg-secondary py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal width="100%">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {stats.map((stat, index) => {
                                const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));
                                const suffix = stat.value.replace(/[0-9,]/g, '');
                                return (
                                    <div key={index} className="text-white">
                                        <div className="text-4xl md:text-5xl font-bold mb-2">
                                            <CountUp end={numericValue} suffix={suffix} duration={2.5} />
                                        </div>
                                        <div className="text-sm md:text-base font-medium opacity-90">{stat.label}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
