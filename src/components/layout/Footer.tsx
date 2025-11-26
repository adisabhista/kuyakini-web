import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company Info */}
                    <div>
                        <div className="flex items-center mb-6 relative h-24 w-72">
                            <Image
                                src="/images/logo-v2.png"
                                alt="KUYAKINI Logo"
                                fill
                                className="object-contain brightness-0 invert"
                            />
                        </div>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Your Reliable Partner for Success. Menyediakan solusi Audit, Keuangan, dan Pelatihan tingkat atas selama lebih dari satu dekade.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-gray-300 hover:text-secondary transition-colors">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" className="text-gray-300 hover:text-secondary transition-colors">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="text-gray-300 hover:text-secondary transition-colors">
                                <Linkedin size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Tautan Cepat</h3>
                        <ul className="space-y-3">
                            <li><Link href="/profile" className="text-gray-300 hover:text-secondary transition-colors">Tentang Kami</Link></li>
                            <li><Link href="/products" className="text-gray-300 hover:text-secondary transition-colors">Layanan Kami</Link></li>
                            <li><Link href="/products/training" className="text-gray-300 hover:text-secondary transition-colors">Program Diklat</Link></li>
                            <li><Link href="/products/consulting" className="text-gray-300 hover:text-secondary transition-colors">Konsultasi</Link></li>
                            <li><a href="https://api.whatsapp.com/send/?phone=087856291665&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-secondary transition-colors">Hubungi Kami</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Kantor Kami</h3>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <MapPin size={20} className="mr-3 text-secondary flex-shrink-0 mt-1" />
                                <div>
                                    <p className="font-medium text-white">Kantor Pusat (Malang)</p>
                                    <p className="text-gray-300 text-sm">Ruko Centra Niaga Ijen H1/6, Jl. I.R Rais, Tanjungrejo, Sukun, Kota Malang.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <MapPin size={20} className="mr-3 text-secondary flex-shrink-0 mt-1" />
                                <div>
                                    <p className="font-medium text-white">Kantor Cabang (Gresik)</p>
                                    <p className="text-gray-300 text-sm">Jl. Kalimantan No. 137, Wonorejo, Yosowilangun, GKB, Gresik.</p>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <Mail size={20} className="mr-3 text-secondary flex-shrink-0" />
                                <a href="mailto:ptlakudayakinetikindonesia@kuyakini.co.id" className="text-gray-300 hover:text-secondary text-sm break-all">
                                    ptlakudayakinetikindonesia@kuyakini.co.id
                                </a>
                            </div>
                            <div className="flex items-center">
                                <Phone size={20} className="mr-3 text-secondary flex-shrink-0" />
                                <p className="text-gray-300 text-sm">+62 8785 6291 665</p>
                            </div>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Buletin</h3>
                        <p className="text-gray-300 mb-4 text-sm">Berlangganan untuk mendapatkan pembaruan terbaru dan jadwal pelatihan.</p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Alamat Email Anda"
                                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-secondary"
                            />
                            <button
                                type="submit"
                                className="w-full bg-secondary text-white font-medium py-2 rounded hover:bg-opacity-90 transition-colors"
                            >
                                Berlangganan
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} PT Laku Daya Kinetik Indonesia. Hak Cipta Dilindungi Undang-Undang.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
