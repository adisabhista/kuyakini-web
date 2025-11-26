'use client';

import { useState } from 'react';
import { Award, Target, Users, X } from 'lucide-react';
import Image from 'next/image';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface Founder {
    name: string;
    role: string;
    desc: string;
    image?: string;
    details?: {
        birth?: string;
        bio?: string;
        education?: string[];
        certifications?: string[];
        skills?: string[];
        experience?: string[];
        current?: string[];
    };
}

export default function ProfilePage() {
    const [selectedFounder, setSelectedFounder] = useState<Founder | null>(null);

    const founders: Founder[] = [
        {
            name: 'Prajoga Widodo',
            role: '',
            desc: '',
            image: '/images/prajoga-widodo.png',
            details: {
                birth: 'Jombang, 27 Februari 1955',
                education: [
                    'D3 PAAP FE Universitas Airlangga',
                    'D3 Sekolah Tinggi Akutansi Negara',
                    'Sekolah Tinggi Ilmu Ekonomi Indonesia (STIESIA) Surabaya',
                    'Pasca Sarjana Universitas Airlangga',
                    'AK Universitas Airlangga'
                ],
                certifications: [
                    'Sertifikasi Diklat Pengadaan PBJ',
                    'Sertifikasi Diklat GCG',
                    'Sertifikasi Diklat TOT',
                    'Sertifikasi PIM',
                    'Sertifikasi Ka SPI (PIA)',
                    'Certified Publik Accountan',
                    'Certified Fraud Audit',
                    'Qualified Risk Governance Profesional'
                ],
                experience: [
                    'Badan Pengawasan Keuangan dan Pembangunan',
                    'Komite Manajemen Risiko PT SIER Surabaya',
                    'Ketua Satuan Pengawasan Intern Yayasan Perbanas Surabaya',
                    'Auditor pada Kantor Akuntan Publik',
                    'Pengajar di UPN Surabaya',
                    'Pengajar di STIESIA Surabaya',
                    'Pengajar di PPA&K Jakarta dan Malang',
                    'Komisaris PT BISA'
                ],
                current: [
                    'Komisaris PT Kuyakini',
                    'Auditor pada Kantor Akuntan Publik',
                    'Pimpinan Pratama Manajemen Consultan'
                ]
            }
        },
        {
            name: 'Mohammad Syamsul Huda',
            role: '',
            desc: '',
            image: '/images/syamsul-huda.png',
            details: {
                birth: '',
                education: [
                    'S1 Ak-Univ Airlangga-Chartered of Accountant',
                    'MBA-Jakarta Institute Management Studies',
                    'S2-MM-BAT-Institut Teknologi Bandung',
                    'S2-M Ak - Univ Pembangunan Nasional Veteran'
                ],
                certifications: [
                    'Sertifikat Training for Trainer',
                    'Qualified Internal Auditor-YPIA',
                    'Profesional Internal Auditor-PPAK',
                    'Certified Professional Financial Reporting',
                    'Certified Corporate Governance Officer',
                    'Certified Profesional Financial Reporting Analysis'
                ],
                experience: [
                    'GM Audit Internal PT Petrokimia Gresik',
                    'GM Administrasi Keuangan PT Petrokimia Gresik',
                    'Direktur Keuangan PT Gresik Cipta Sejahtera',
                    'Komisaris PT Graha Sarana Gresik',
                    'Ketua I Yayasan Petrokimia Gresik',
                    'Pengawas Koperasi Kel. Besar Petrokimia Gresik',
                    'Komisaris PT Petrokopindo Cipta Selaras',
                    'Komisaris PT Bina Ilmu Sejahtera Audita',
                    'Konsultan PT Pilog Jakarta',
                    'Manager Audit Internal PT Petrosida Gresik',
                    'Manager Audit Internal PT Oxo Nusantara'
                ],
                current: [
                    'Pengawas Kop. HPG',
                    'Direktur Utama PT PKP2I',
                    'Direktur Utama PT Kuyakini'
                ]
            }
        },
        {
            name: 'Muhammad Suyono',
            role: '',
            desc: '',
            image: '/images/suyono.png',
            details: {
                birth: 'Gresik, 04 Februari 1958',
                education: [
                    'Sarjana Administrasi Niaga',
                    'Akademi Administrasi Niaga'
                ],
                experience: [
                    'Kepala Satuan Pengawasan Internal PT Petrosida Gresik',
                    'Kepala Departemen Administrasi & Keuangan merangkap Representatif (Penerapan ISO) Manajemen',
                    'Kepala Departemen/Staf khusus Direksi Bidang Pengawasan PT Petrokimia Kayaku',
                    'Kepala Departemen Satuan Pengawas Intern merangkap Manajemen Risiko PT Petrokimia Kayaku',
                    'Manager Audit Internal PT Petrosida Gresik',
                    'Fasilitator Training Audit Internal MR dan GCG',
                    'Direktur Utama PT Bisa'
                ],
                current: [
                    'Kepala SPI PT Gresik Migas (Perseroda)'
                ]
            }
        },
        {
            name: 'Purwoko Danardono',
            role: '',
            desc: '',
            image: '/images/purwoko-danardono.png',
            details: {
                birth: 'Jogjakarta, 01 Oktober 1960',
                education: [
                    'Fakultas Ekonomi, Jurusan Manajemen, Universitas Jember',
                    'PPAK Malang'
                ],
                experience: [
                    'Kepala Departemen Administrasi & Keuangan merangkap Representatif (Penerapan ISO) Manajemen',
                    'Kepala Departemen/Staf khusus Direksi Bidang Pengawasan PT Petrokimia Kayaku',
                    'Kepala Departemen Satuan Pengawas Intern merangkap Manajemen Risiko PT Petrokimia Kayaku',
                    'Manager Audit Internal PT Petrosida Gresik',
                    'Fasilitator Training Audit Internal MR dan GCG',
                    'Direktur Utama PT Bisa'
                ],
                current: [
                    'Kepala SPI PT Gresik Migas (Perseroda)'
                ]
            }
        },
        {
            name: 'Bambang Lesmoko',
            role: '',
            desc: '',
            image: '/images/bambang-lesmoko.png',
            details: {
                education: [
                    'S1 Ilmu Tanah ITB',
                    'S1 Hukum Bisnis Universitas Airlangga',
                    'S2 Magister Manajemen Bisnis ITB',
                    'S2 Hukum Bisnis Universitas Airlangga',
                    'S3 Hukum Bisnis Universitas Airlangga'
                ],
                certifications: [
                    'Certified Professional Internal Auditor (CPIA)',
                    'Qualified Risk Governance Profesional (QRGP)',
                    'Certified Governance Oversight Profesional (CGOP)'
                ],
                experience: [
                    'GM Penjualan PT Petrokimia Gresik',
                    'GM Logistik Pemasaran PT Petrokimia Gresik',
                    'Direktur Utama PT Petrosida Gresik',
                    'Direktur Komersil PT Pupuk Sriwidjaja Palembang',
                    'Konsultan Pemasaran PT Pupuk Iskandar Muda',
                    'Komisaris Utama PT Pupuk Indonesia Logistik',
                    'Fasilitator / Asesor PT Bumi Pertiwi Mandiri PPA&K'
                ]
            }
        },
        {
            name: 'Budi Hanta',
            role: '',
            desc: '',
            image: '/images/budi-hanta.png',
            details: {
                birth: 'Klaten, 25 Oktober 1972',
                bio: 'Konsultan dalam bidang Audit, Internal Control, Manajemen Risiko dan Tata Kelola Perusahaan yang baik, dengan riwayat bekerja di sektor swasta selama 20 tahun dan telah mendedikasikan kehalian baik dalam bidang pelatihan dan konsultansi Manajemen. Menjadi Asesor Audit Internal Lisensi BNSP sejak 2017 no Register MET 000 002770 2017 serta funding fathers LSPAI, PT Bisa dan PT BPM.',
                certifications: [
                    'Asesor Audit Internal Lisensi BNSP (Reg: MET 000 002770 2017)'
                ],
                skills: [
                    'Strategic: Manajemen Risiko, Tata Kelola Perusahaan, Manajemen Kinerja, SDM, Pemantauan Proyek, Peningkatan Proses Bisnis, Peramalan, Manajemen Operasi',
                    'Technical: Asesmen Maturitas Manajemen Risiko, Auditing, Asesmen GCG',
                    'Commercial: Marketing Proyek'
                ],
                experience: [
                    '20 tahun bekerja di sektor swasta',
                    'Funding fathers LSPAI, PT Bisa dan PT BPM'
                ]
            }
        },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <section className="bg-primary text-white py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Tentang KUYAKINI</h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            PT Laku Daya Kinetik Indonesia - Your Reliable Partner for Success.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            {/* Vision & Mission */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <ScrollReveal width="100%" direction="left">
                            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
                                <div className="flex items-center mb-6">
                                    <Target className="text-secondary mr-4" size={32} />
                                    <h2 className="text-2xl font-bold text-primary">Visi Kami</h2>
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    Menjadi mitra yang paling terpercaya dan andal dalam menyediakan solusi terintegrasi untuk Audit, Keuangan, dan Pengembangan Sumber Daya Manusia di Indonesia.
                                </p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal width="100%" direction="right" delay={0.2}>
                            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
                                <div className="flex items-center mb-6">
                                    <Award className="text-secondary mr-4" size={32} />
                                    <h2 className="text-2xl font-bold text-primary">Misi Kami</h2>
                                </div>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-start"><span className="mr-2">•</span> Menyampaikan program pelatihan dan sertifikasi berkualitas tinggi.</li>
                                    <li className="flex items-start"><span className="mr-2">•</span> Menyediakan layanan konsultasi ahli yang mendorong pertumbuhan bisnis.</li>
                                    <li className="flex items-start"><span className="mr-2">•</span> Menerapkan praktik Tata Kelola Perusahaan yang Baik (GCG) yang efektif.</li>
                                </ul>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Founders */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal width="100%">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-primary mb-4">Kepemimpinan Kami</h2>
                            <p className="text-gray-600">Temui para ahli di balik KUYAKINI.</p>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {founders.map((founder, idx) => (
                            <ScrollReveal key={idx} width="100%" delay={idx * 0.1}>
                                <div
                                    className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center cursor-pointer group h-full"
                                    onClick={() => founder.details && setSelectedFounder(founder)}
                                >
                                    <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center text-gray-400 overflow-hidden relative">
                                        {founder.image ? (
                                            <Image src={founder.image} alt={founder.name} fill className="object-cover" />
                                        ) : (
                                            <Users size={40} />
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">{founder.name}</h3>
                                    {founder.role && <p className="text-secondary font-medium mb-4">{founder.role}</p>}
                                    {founder.desc && <p className="text-gray-500 text-sm">{founder.desc}</p>}
                                    {founder.details && (
                                        <p className="text-xs text-blue-500 mt-4 font-semibold">Klik untuk melihat profil</p>
                                    )}
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Legal & Accreditations */}
            <section className="py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-primary mb-12">Legalitas & Akreditasi</h2>
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                            {/* Placeholders for logos */}
                            <div className="text-xl font-bold text-gray-400">BNSP</div>
                            <div className="text-xl font-bold text-gray-400">KAN</div>
                            <div className="text-xl font-bold text-gray-400">LSP Teknisi Akuntansi</div>
                        </div>
                        <div className="mt-12 text-sm text-gray-500">
                            <p>NIB: 0308240033178</p>
                            <p>Notary: Yudo Sigit Riswanto, SH</p>
                        </div>

                        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            <div className="flex flex-col items-center">
                                <div className="relative w-full aspect-[3/4] shadow-lg rounded-lg overflow-hidden border border-gray-100 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src="/images/legal-nib.jpg"
                                        alt="NIB Document"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <p className="mt-4 text-gray-600 font-medium">Nomor Induk Berusaha (NIB)</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="relative w-full aspect-[3/4] shadow-lg rounded-lg overflow-hidden border border-gray-100 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src="/images/legal-akta.jpg"
                                        alt="Akta Notaris Document"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <p className="mt-4 text-gray-600 font-medium">Akta Pendirian Perusahaan</p>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* Profile Modal */}
            {selectedFounder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedFounder(null)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative" onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedFounder(null)}
                            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="p-8 md:p-12">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="w-full md:w-1/3 flex flex-col items-center">
                                    <div className="w-48 h-48 bg-gray-200 rounded-full overflow-hidden relative mb-6 shadow-lg">
                                        {selectedFounder.image ? (
                                            <Image src={selectedFounder.image} alt={selectedFounder.name} fill className="object-cover" />
                                        ) : (
                                            <Users size={80} className="text-gray-400 m-auto" />
                                        )}
                                    </div>
                                    <h2 className="text-2xl font-bold text-primary text-center">{selectedFounder.name}</h2>
                                    {selectedFounder.role && <p className="text-secondary font-medium text-center mb-2">{selectedFounder.role}</p>}
                                    {selectedFounder.details?.birth && (
                                        <p className="text-gray-500 text-sm text-center">{selectedFounder.details.birth}</p>
                                    )}
                                    {selectedFounder.details?.bio && (
                                        <p className="text-gray-600 text-sm text-center mt-4 leading-relaxed">{selectedFounder.details.bio}</p>
                                    )}
                                </div>

                                <div className="w-full md:w-2/3 space-y-8">
                                    {selectedFounder.details?.education && selectedFounder.details.education.length > 0 && (
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-3 border-b pb-2">Pendidikan</h3>
                                            <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                {selectedFounder.details.education.map((edu, i) => (
                                                    <li key={i}>{edu}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {selectedFounder.details?.certifications && selectedFounder.details.certifications.length > 0 && (
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-3 border-b pb-2">Sertifikasi</h3>
                                            <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                {selectedFounder.details.certifications.map((cert, i) => (
                                                    <li key={i}>{cert}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {selectedFounder.details?.skills && selectedFounder.details.skills.length > 0 && (
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-3 border-b pb-2">Keahlian</h3>
                                            <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                {selectedFounder.details.skills.map((skill, i) => (
                                                    <li key={i}>{skill}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {selectedFounder.details?.experience && selectedFounder.details.experience.length > 0 && (
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-3 border-b pb-2">Pengalaman Kerja</h3>
                                            <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                {selectedFounder.details.experience.map((exp, i) => (
                                                    <li key={i}>{exp}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {selectedFounder.details?.current && selectedFounder.details.current.length > 0 && (
                                        <div>
                                            <h3 className="text-lg font-bold text-primary mb-3 border-b pb-2">Pekerjaan Saat Ini</h3>
                                            <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                {selectedFounder.details.current.map((curr, i) => (
                                                    <li key={i}>{curr}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
