'use client';

import { useState } from 'react';
import { blogPosts, categories } from '@/lib/blog-data';
import BlogCard from '@/components/blog/BlogCard';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { Search } from 'lucide-react';

export default function BlogPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua');

    const filteredPosts = blogPosts.filter((post) => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'Semua' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const popularPosts = blogPosts.slice(0, 3);

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header */}
            <section className="bg-primary text-white py-20">
                <ScrollReveal width="100%">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Berita & Artikel</h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Wawasan terbaru seputar audit, manajemen risiko, dan tata kelola perusahaan.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Search Bar (Mobile only, visible on desktop in sidebar) */}
                        <div className="mb-8 lg:hidden">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Cari artikel..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                                />
                                <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                            </div>
                        </div>

                        {/* Category Filter (Mobile) */}
                        <div className="flex overflow-x-auto pb-4 mb-6 gap-2 lg:hidden no-scrollbar">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category
                                            ? 'bg-primary text-white'
                                            : 'bg-white text-gray-600 border border-gray-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Blog Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {filteredPosts.length > 0 ? (
                                filteredPosts.map((post, index) => (
                                    <ScrollReveal key={post.id} delay={index * 0.1} width="100%">
                                        <BlogCard post={post} />
                                    </ScrollReveal>
                                ))
                            ) : (
                                <div className="col-span-full text-center py-12 text-gray-500">
                                    Tidak ada artikel yang ditemukan.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="hidden lg:block space-y-8">
                        {/* Search Widget */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Pencarian</h3>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Cari artikel..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                                />
                                <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                            </div>
                        </div>

                        {/* Categories Widget */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Kategori</h3>
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Popular Posts Widget */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Artikel Populer</h3>
                            <div className="space-y-4">
                                {popularPosts.map((post) => (
                                    <div key={post.id} className="group cursor-pointer">
                                        <h4 className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-2 mb-1">
                                            {post.title}
                                        </h4>
                                        <p className="text-xs text-gray-500">{post.date}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
