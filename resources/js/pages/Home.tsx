import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import StoreLayout from '../layouts/StoreLayout';
import { flyToCart } from '../lib/flyToCart';
import { productWaText, waUrl } from '../lib/format';
import type { Product, Setting } from '../types';

interface HomeProps {
    settings: Setting | null;
    newProducts: Product[];
    featuredProducts: Product[];
}

const DEFAULT_MAPS_EMBED =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15812.0!2d110.369!3d-7.795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5787bd5b6bc5%3A0x217d87bd75ebbb1!2sYogyakarta!5e0!3m2!1sen!2sid!4v1689304928372!5m2!1sen!2sid';

function safeMapsEmbedUrl(raw: string | null | undefined): string {
    if (!raw) return DEFAULT_MAPS_EMBED;
    const trimmed = raw.trim();
    if (trimmed.startsWith('https://www.google.com/maps/embed')) {
        return trimmed;
    }
    const match = trimmed.match(/src=["'](https:\/\/www\.google\.com\/maps\/embed[^"']+)["']/);
    return match ? match[1] : DEFAULT_MAPS_EMBED;
}

export default function Home({ settings, newProducts, featuredProducts }: HomeProps) {
    const [addingId, setAddingId] = useState<number | null>(null);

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
        <StoreLayout title="Beranda">
            <section className="relative h-[calc(100vh-96px)] min-h-[560px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10">
                <img
                    src="https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=2000"
                    alt="Hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
                <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                    <div className="max-w-xl text-white">
                        <p className="text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] uppercase font-semibold text-green-200 mb-4 md:mb-6">
                            Toko Bunga Premium
                        </p>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair leading-[1.1] md:leading-[1.08] mb-6 md:mb-8">
                            Bunga Indah
                            <br />
                            <span className="italic font-light text-3xl md:text-5xl lg:text-6xl text-green-100">untuk Momen Spesial</span>
                        </h1>
                        <p className="text-xs md:text-sm font-light leading-relaxed mb-8 md:mb-10 text-gray-200 max-w-md">
                            Rangkaian buket bunga segar yang dipilih dan dirangkai dengan penuh perhatian. Hadir untuk menemani setiap momen berharga dalam hidup Anda.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                            <Link href="/koleksi" className="btn-primary text-center">
                                Lihat Koleksi
                            </Link>
                            {settings && (
                                <a
                                    href={waUrl(settings.whatsapp)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-outline !border-white !text-white hover:!bg-white hover:!text-[#1d2e24] text-center flex items-center justify-center gap-2"
                                >
                                    <i className="ph ph-whatsapp-logo text-base" /> Pesan via WhatsApp
                                </a>
                            )}
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
                    <span className="text-[9px] uppercase tracking-widest">Gulir ke bawah</span>
                    <div className="w-px h-8 bg-white/40 animate-pulse" />
                </div>
            </section>

            {newProducts.length > 0 && (
                <section className="py-20 bg-white relative z-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-end justify-between mb-10">
                            <div>
                                <p className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-semibold mb-2">Baru Tiba</p>
                                <h2 className="text-3xl md:text-4xl font-playfair text-[#1d2e24]">Desain Terbaru</h2>
                            </div>
                            <Link
                                href="/koleksi"
                                className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] hover:opacity-60 transition group shrink-0"
                            >
                                Lihat Semua <i className="ph ph-arrow-right group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                            {newProducts.map((p) => (
                                <div key={p.id} className="group bg-white flex flex-col">
                                    <div className="overflow-hidden aspect-square img-wrap bg-gray-100 relative">
                                        <img src={p.image_url} alt={p.name} className="w-full h-full object-cover img-zoom" loading="lazy" />
                                        <span className="absolute top-3 left-3 bg-[#1d2e24] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1">
                                            Baru
                                        </span>
                                    </div>
                                    <div className="p-4 flex flex-col grow">
                                        <span className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1">{p.category_label}</span>
                                        <h3 className="font-playfair text-base text-gray-900 mb-1 group-hover:text-[#1d2e24] transition">{p.name}</h3>
                                        <p className="text-xs text-gray-500 font-light leading-relaxed mb-4 line-clamp-2 grow">{p.description}</p>
                                        <div className="flex flex-wrap items-center justify-between border-t border-gray-100 pt-3 mt-auto gap-y-2 gap-x-1">
                                            <span className="text-sm font-bold text-[#1d2e24] shrink-0">{p.formatted_price}</span>
                                            <div className="flex gap-1.5 shrink-0">
                                                <button
                                                    type="button"
                                                    disabled={addingId === p.id}
                                                    onClick={(e) => handleAddToCart(p.id, e.currentTarget, p.image_url)}
                                                    className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-gray-500 hover:text-[#1d2e24] transition border border-gray-200 hover:border-[#1d2e24] px-1.5 py-1 cursor-pointer"
                                                >
                                                    {addingId === p.id ? (
                                                        <i className="ph ph-spinner animate-spin text-xs" />
                                                    ) : (
                                                        <>
                                                            <i className="ph ph-shopping-bag text-xs" /> Beli
                                                        </>
                                                    )}
                                                </button>
                                                <a
                                                    href={waUrl(settings?.whatsapp, productWaText(p.name, p.formatted_price))}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex items-center justify-center text-[9px] font-bold uppercase tracking-widest text-[#1d2e24] hover:opacity-70 transition border border-[#1d2e24] w-6 h-6 shrink-0"
                                                >
                                                    <i className="ph ph-whatsapp-logo text-xs" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 text-center md:hidden">
                            <Link href="/koleksi" className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#1d2e24]">
                                Lihat Semua <i className="ph ph-arrow-right" />
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            <section id="tentang" className="bg-[#FAFAFA] border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="flex flex-col md:flex-row items-stretch">
                        <div className="w-full md:w-1/2 img-wrap h-72 md:h-[520px]">
                            <img
                                src="https://images.unsplash.com/photo-1572454591674-2739f30d8c40?q=80&w=900"
                                alt="Tentang Kami"
                                className="w-full h-full object-cover img-zoom"
                            />
                        </div>
                        <div className="w-full md:w-1/2 px-6 md:px-16 py-12 md:py-14 bg-white flex flex-col justify-center border border-gray-100 md:border-l-0">
                            <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-semibold mb-5">Tentang Kami</p>
                            <h2 className="text-3xl md:text-4xl font-playfair text-[#1d2e24] mb-6 leading-snug">
                                Lebih dari Sekadar
                                <br />
                                Toko Bunga
                            </h2>
                            <p className="text-gray-600 font-light leading-relaxed mb-5 text-sm">
                                Kami percaya bunga adalah bahasa universal untuk cinta, terima kasih, dan harapan. Setiap tangkai dipilih dengan seksama dan dirangkai dengan sepenuh hati oleh florist kami.
                            </p>
                            <div className="grid grid-cols-3 gap-6 mb-10 border-t border-gray-100 pt-8">
                                {[
                                    ['500+', 'Pelanggan'],
                                    ['100%', 'Segar'],
                                    ['5★', 'Rating'],
                                ].map(([num, label], idx) => (
                                    <div key={label} className={`text-center ${idx > 0 ? 'border-l border-gray-100' : ''}`}>
                                        <p className="font-playfair text-3xl text-[#1d2e24] font-semibold">{num}</p>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{label}</p>
                                    </div>
                                ))}
                            </div>
                            {settings && (
                                <a
                                    href={waUrl(settings.whatsapp)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] hover:opacity-60 transition group self-start"
                                >
                                    Hubungi Kami <i className="ph ph-arrow-right group-hover:translate-x-1 transition-transform" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-gray-200 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y-2 md:divide-y-0 md:divide-x divide-gray-100">
                        {[
                            ['ph-light ph-flower', 'Bunga Segar', 'Dipilih langsung setiap hari dari petani terbaik.'],
                            ['ph-light ph-truck', 'Pengiriman Cepat', 'Pesan pagi, terima di hari yang sama.'],
                            ['ph-light ph-leaf', 'Dirangkai Sendiri', 'Dibuat secara manual oleh florist kami.'],
                            ['ph-light ph-envelope-open', 'Kartu Gratis', 'Kartu ucapan personal tanpa biaya tambahan.'],
                        ].map(([icon, title, desc]) => (
                            <div key={title} className="flex flex-col items-center text-center px-4 pt-6 md:pt-0">
                                <i className={`${icon} text-3xl text-[#1d2e24] mb-4`} />
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] mb-2">{title}</h3>
                                <p className="text-xs text-gray-500 leading-relaxed font-light">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {featuredProducts.length > 0 && (
                <section className="py-24 bg-white border-b border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <p className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-semibold mb-3">Pilihan Kami</p>
                            <h2 className="text-4xl md:text-5xl font-playfair text-[#1d2e24]">Rangkaian untuk Setiap Momen</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                            {featuredProducts.map((p) => (
                                <div key={p.id} className="group flex flex-col">
                                    <div className="img-wrap aspect-[4/5] bg-gray-100">
                                        <img src={p.image_url} alt={p.name} className="w-full h-full object-cover img-zoom" loading="lazy" />
                                    </div>
                                    <div className="mt-4 text-center">
                                        <span className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">{p.category_label}</span>
                                        <h3 className="font-playfair text-sm mt-1 group-hover:text-[#1d2e24] transition">{p.name}</h3>
                                        <p className="text-xs text-gray-500 font-light mt-1">{p.formatted_price}</p>
                                        <div className="flex flex-wrap gap-2 justify-center mt-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                                            <button
                                                type="button"
                                                disabled={addingId === p.id}
                                                onClick={(e) => handleAddToCart(p.id, e.currentTarget, p.image_url)}
                                                className="btn-primary !px-4 !py-2 !text-[9px]"
                                            >
                                                <i className="ph ph-shopping-bag" /> Beli
                                            </button>
                                            <a
                                                href={waUrl(settings?.whatsapp, productWaText(p.name, p.formatted_price))}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn-outline !px-4 !py-2 !text-[9px]"
                                            >
                                                <i className="ph ph-whatsapp-logo" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/koleksi" className="btn-primary">
                                Lihat Semua Koleksi
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-[#FAFAFA] border-b border-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-stretch">
                        <div className="w-full md:w-1/2 px-8 md:px-16 py-14 bg-white flex flex-col justify-center border border-gray-100 md:border-r-0">
                            <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-semibold mb-5">Florist Utama Kami</p>
                            <h2 className="text-3xl md:text-4xl font-playfair text-[#1d2e24] mb-6 leading-snug">
                                Sentuhan Personal
                                <br />
                                di Setiap Rangkaian
                            </h2>
                            <p className="text-gray-600 font-light leading-relaxed mb-8 text-sm">
                                Dengan pengalaman lebih dari 10 tahun di dunia floristry, tim kami yang dipimpin oleh florist ahli memastikan setiap tangkai bunga dipilih secara teliti. Kami memadukan teknik klasik dan estetika modern untuk menciptakan buket yang tidak hanya indah, tetapi juga penuh makna untuk merayakan hari spesial Anda.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0">
                                    <img
                                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200"
                                        alt="Sarah"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="font-playfair text-lg text-[#1d2e24] font-medium leading-none">Sarah Amalia</p>
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Head Florist</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 img-wrap h-72 md:h-[520px]">
                            <img
                                src="https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?q=80&w=900"
                                alt="Florist merangkai bunga"
                                className="w-full h-full object-cover img-zoom"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-semibold mb-4">Keunggulan Kami</p>
                    <h2 className="text-4xl font-playfair text-[#1d2e24] mb-16">Mengapa Memilih Kami?</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                        {[
                            ['ph-light ph-heart', 'Kualitas Terjamin', 'Bunga segar pilihan terbaik yang bertahan lebih lama.'],
                            ['ph-light ph-hands-clapping', 'Dibuat dengan Tangan', 'Dirangkai manual dengan sentuhan profesional.'],
                            ['ph-light ph-plant', 'Ramah Lingkungan', 'Mendukung petani lokal dan produk eco-friendly.'],
                            ['ph-light ph-smiley', 'Layanan Ramah', 'Tim kami siap membantu kebutuhan floral Anda.'],
                        ].map(([icon, title, desc]) => (
                            <div key={title}>
                                <i className={`${icon} text-2xl text-[#1d2e24] mb-4`} />
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] mb-3">{title}</h3>
                                <p className="text-xs text-gray-500 font-light leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="kontak" className="py-24 bg-white border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <p className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-semibold mb-4">Temukan &amp; Hubungi Kami</p>
                        <h2 className="text-4xl font-playfair text-[#1d2e24]">Kontak &amp; Lokasi</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                        <div className="space-y-8">
                            {settings && (
                                <>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] mb-3">Alamat</p>
                                        <p className="text-gray-600 font-light text-sm leading-relaxed">{settings.address}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] mb-3">Jam Buka</p>
                                        <p className="text-gray-600 font-light text-sm leading-relaxed">
                                            Senin – Sabtu: 08.00 – 19.00 WIB
                                            <br />
                                            Minggu: 09.00 – 15.00 WIB
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#1d2e24] mb-3">Kontak</p>
                                        <a href={waUrl(settings.whatsapp)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#1d2e24] mb-2">
                                            <i className="ph ph-whatsapp-logo text-base text-[#1d2e24]" /> {settings.whatsapp}
                                        </a>
                                        <a
                                            href={`https://instagram.com/${settings.instagram.replace(/^@+/, '')}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#1d2e24]"
                                        >
                                            <i className="ph ph-instagram-logo text-base text-[#1d2e24]" /> {settings.instagram}
                                        </a>
                                    </div>
                                    <a href={waUrl(settings.whatsapp)} target="_blank" rel="noreferrer" className="btn-primary block text-center">
                                        Pesan via WhatsApp
                                    </a>
                                </>
                            )}
                        </div>
                        <div className="md:col-span-2 h-[300px] md:h-[420px] border border-gray-200 w-full overflow-hidden">
                            <iframe
                                src={safeMapsEmbedUrl(settings?.maps_embed)}
                                className="w-full h-full"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                                title="Lokasi Fleure Flower"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#18231d] py-20 relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="text-white text-center md:text-left">
                        <h2 className="text-3xl font-playfair mb-4">
                            Hadirkan Keindahan
                            <br />
                            ke Kehidupan Sehari-hari
                        </h2>
                        <p className="text-gray-300 font-light text-sm">Hubungi kami untuk pesanan custom atau konsultasi kebutuhan floral Anda.</p>
                    </div>
                    {settings && (
                        <a
                            href={waUrl(settings.whatsapp)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-[#a3ad9d] text-[#18231d] px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-white transition shrink-0"
                        >
                            <i className="ph ph-whatsapp-logo text-lg" /> Hubungi via WhatsApp
                        </a>
                    )}
                </div>
            </section>
        </StoreLayout>
    );
}
