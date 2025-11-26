import ServicePillars from "@/components/home/ServicePillars";
import { stats } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal width="100%">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Your Reliable Partner for <span className="text-secondary">Success</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                Memberdayakan bisnis melalui solusi Audit, Keuangan, dan Pelatihan ahli.
                Bermitra dengan KUYAKINI untuk membuka potensi penuh Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="bg-secondary text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-opacity-90 transition-all flex items-center justify-center"
                >
                  Jelajahi Layanan
                  <ArrowRight className="ml-2" />
                </Link>
                <a
                  href="https://api.whatsapp.com/send/?phone=087856291665&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white hover:text-primary transition-all flex items-center justify-center"
                >
                  Hubungi Kami
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Decorative Element */}
        <div className="absolute right-0 bottom-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent hidden lg:block"></div>
      </section>

      {/* Stats Section */}
      <section className="bg-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>

      {/* Service Pillars */}
      <ScrollReveal width="100%" delay={0.2}>
        <ServicePillars />
      </ScrollReveal>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <ScrollReveal width="100%">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Siap Meningkatkan Bisnis Anda?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Bergabunglah dengan lebih dari 1.300 klien korporat yang telah mempercayai KUYAKINI untuk kebutuhan pertumbuhan dan kepatuhan mereka.
            </p>
            <a
              href="https://api.whatsapp.com/send/?phone=087856291665&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white px-10 py-4 rounded-md font-bold text-lg hover:bg-secondary transition-colors"
            >
              Mulai Hari Ini
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
