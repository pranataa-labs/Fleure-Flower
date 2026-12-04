import { router } from '@inertiajs/react';
import { useState } from 'react';
import StoreLayout from '../layouts/StoreLayout';
import { flyToCart } from '../lib/flyToCart';
import { productWaText, waUrl } from '../lib/format';
import type { Product, Setting } from '../types';

interface KoleksiProps {
    settings: Setting | null;
    products: Product[];
    initialFilter?: string;
}

const FILTERS = [
    ['all', 'Semua'],
    ['buket', 'Buket Bunga'],
    ['fresh_flower', 'Fresh Flower'],
    ['amplop', 'Kartu & Amplop'],
] as const;

export default function Koleksi({ settings, products, initialFilter = 'all' }: KoleksiProps) {
    const [activeFilter, setActiveFilter] = useState<string>(initialFilter);
    const [addingId, setAddingId] = useState<number | null>(null);

    const filtered = activeFilter === 'all' ? products : products.filter((p) => p.category === activeFilter);

    function handleSelectFilter(f: string) {
        setActiveFilter(f);
        const url = new URL(window.location.href);
        if (f === 'all') {
            url.searchParams.delete('filter');
        } else {
            url.searchParams.set('filter', f);
        }
        window.history.pushState({}, '', url);
    }

    function handleAddToCart(productId: number, buttonEl: HTMLElement, imageUrl: string) {
        flyToCart(buttonEl, imageUrl);
        setAddingId(productId);
        router.post(
            `/cart/add/${productId}`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setAddingId(null),
            },
        );
    }

    return (
        <StoreLayout title="Koleksi Kami">
            <div className="bg-[#FAFAFA] pt-20 pb-16 text-center px-4 border-b border-gray-200">
                <p className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-semibold mb-4">Temukan Pilihan Anda</p>
                <h1 className="text-4xl md:text-5xl font-playfair text-[#1d2e24] mb-6">Semua Koleksi</h1>
                <p className="text-gray-600 font-light text-sm leading-relaxed max-w-lg mx-auto">
                    Jelajahi seluruh koleksi buket, fresh flower, dan kartu ucapan kami yang dirangkai khusus untuk setiap momen spesial.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-wrap justify-center gap-8 mb-14 border-b border-gray-200 pb-6">
                    {FILTERS.map(([value, label]) => {
                        const isActive = activeFilter === value;
                        return (
                            <button
                                key={value}
                                type="button"
                                onClick={() => handleSelectFilter(value)}
                                className={`text-[11px] font-semibold tracking-widest uppercase border-b-2 pb-2 transition-all cursor-pointer ${
                                    isActive ? 'text-[#1d2e24] border-[#1d2e24]' : 'text-gray-400 border-transparent'
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-32 border border-gray-100 bg-white">
                        <p className="font-playfair text-2xl text-[#1d2e24] mb-2">Koleksi Kosong</p>
                        <p className="text-sm font-light text-gray-500">Belum ada produk yang tersedia saat ini.</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-20">
                        <i className="ph-light ph-magnifying-glass text-5xl text-gray-300 mb-4 block" />
                        <p className="font-playfair text-2xl text-[#1d2e24] mb-2">Produk Tidak Ditemukan</p>
                        <p className="text-sm font-light text-gray-500">Kategori ini belum memiliki produk yang tersedia.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-14">
                        {filtered.map((p) => (
                            <div key={p.id} className="group flex flex-col">
                                <div className="img-wrap aspect-[3/4] bg-gray-100 relative">
                                    <img src={p.image_url} alt={p.name} className="w-full h-full object-cover img-zoom" loading="lazy" />
                                    <div className="absolute inset-0 bg-black/0 md:group-hover:bg-black/8 transition-all duration-500 flex items-end justify-center pb-4 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                        <div className="flex flex-wrap justify-center gap-1.5 px-2">
                                            <button
                                                type="button"
                                                disabled={addingId === p.id}
                                                onClick={(e) => handleAddToCart(p.id, e.currentTarget, p.image_url)}
                                                className="bg-white text-[#1d2e24] text-[9px] font-bold uppercase tracking-widest px-3 py-2 hover:bg-[#1d2e24] hover:text-white transition flex items-center gap-1 cursor-pointer"
                                            >
                                                {addingId === p.id ? (
                                                    <i className="ph ph-spinner animate-spin" />
                                                ) : (
                                                    <>
                                                        <i className="ph ph-shopping-bag" /> Beli
                                                    </>
                                                )}
                                            </button>
                                            <a
                                                href={waUrl(settings?.whatsapp, productWaText(p.name, p.formatted_price))}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="bg-[#1d2e24] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-2 hover:bg-white hover:text-[#1d2e24] transition flex items-center gap-1"
                                            >
                                                <i className="ph ph-whatsapp-logo" /> Pesan
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-5 px-1">
                                    <span className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">{p.category_label}</span>
                                    <h3 className="font-playfair text-sm text-gray-900 group-hover:text-[#1d2e24] transition">{p.name}</h3>
                                    <p className="text-xs text-gray-500 font-light mt-1">{p.formatted_price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </StoreLayout>
    );
}
