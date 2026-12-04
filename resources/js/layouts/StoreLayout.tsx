import { Head, Link, usePage } from '@inertiajs/react';
import { type ReactNode, useEffect, useState } from 'react';
import { igUrl, waUrl } from '../lib/format';
import type { SharedProps } from '../types';

interface StoreLayoutProps {
    title?: string;
    children: ReactNode;
}

export default function StoreLayout({ title, children }: StoreLayoutProps) {
    const { props, url } = usePage<SharedProps>();
    const settings = props.settings;
    const cartCount = props.cartCount ?? 0;
    const user = props.auth?.user ?? null;
    const appName = props.name || 'Fleure Flower';

    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isHome = url === '/';
    const isKoleksi = url.startsWith('/koleksi');

    return (
        <>
            {title && <Head title={`${title} — ${appName}`} />}
            <div id="app-wrapper" className="flex flex-col min-h-screen w-full overflow-x-hidden relative pt-24 bg-white text-gray-800">
                <nav
                    id="navbar"
                    className={`bg-white/85 backdrop-blur-md fixed top-0 left-0 w-full z-50 border-b border-gray-200/60 transition-all duration-300 ${
                        scrolled ? 'shadow-md' : 'shadow-sm'
                    }`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-24">
                            <Link href="/" className="flex flex-col leading-none">
                                <span className="font-playfair text-2xl uppercase tracking-wide text-[#1d2e24]">{appName}</span>
                                <span className="text-[8px] tracking-[0.22em] uppercase text-gray-400 mt-1 font-sans">Toko Bunga Premium</span>
                            </Link>

                            <div className="hidden md:flex items-center gap-10">
                                <Link
                                    href="/"
                                    prefetch
                                    className={`relative text-[11px] tracking-[0.14em] uppercase font-semibold py-2 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#1d2e24] after:origin-left after:transition-transform after:duration-300 hover:text-[#1d2e24] hover:after:scale-x-100 ${
                                        isHome ? 'text-[#1d2e24] after:scale-x-100' : 'text-gray-600 after:scale-x-0'
                                    }`}
                                >
                                    Beranda
                                </Link>
                                <Link
                                    href="/koleksi"
                                    prefetch
                                    className={`relative text-[11px] tracking-[0.14em] uppercase font-semibold py-2 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#1d2e24] after:origin-left after:transition-transform after:duration-300 hover:text-[#1d2e24] hover:after:scale-x-100 ${
                                        isKoleksi ? 'text-[#1d2e24] after:scale-x-100' : 'text-gray-600 after:scale-x-0'
                                    }`}
                                >
                                    Koleksi
                                </Link>
                                <Link
                                    href="/#tentang"
                                    className="relative text-[11px] tracking-[0.14em] uppercase font-semibold text-gray-600 py-2 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#1d2e24] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:text-[#1d2e24] hover:after:scale-x-100"
                                >
                                    Tentang Kami
                                </Link>
                                <Link
                                    href="/#kontak"
                                    className="relative text-[11px] tracking-[0.14em] uppercase font-semibold text-gray-600 py-2 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#1d2e24] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:text-[#1d2e24] hover:after:scale-x-100"
                                >
                                    Kontak
                                </Link>
                            </div>

                            <div className="hidden md:flex items-center gap-5">
                                <Link href="/cart" prefetch className="relative text-gray-600 hover:text-[#1d2e24] transition" id="cart-icon-container">
                                    <i className="ph ph-shopping-bag text-xl" id="cart-icon" />
                                    {cartCount > 0 && (
                                        <span
                                            id="cart-badge"
                                            className="absolute -top-2 -right-2 bg-[#1d2e24] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                                        >
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>

                                {user ? (
                                    <Link href="/profile" className="text-gray-600 hover:text-[#1d2e24] transition flex items-center" title="Profil">
                                        {user.avatar?.startsWith('http') ? (
                                            <img
                                                src={user.avatar}
                                                alt="Avatar"
                                                className="w-6 h-6 rounded-full object-cover border border-gray-200"
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : user.avatar ? (
                                            <i className={`ph ${user.avatar} text-xl`} />
                                        ) : (
                                            <i className="ph ph-user text-xl" />
                                        )}
                                    </Link>
                                ) : (
                                    <Link href="/login" className="text-gray-600 hover:text-[#1d2e24] transition" title="Login">
                                        <i className="ph ph-user text-xl" />
                                    </Link>
                                )}
                            </div>

                            <button
                                id="mob-btn"
                                type="button"
                                onClick={() => setMobileOpen((prev) => !prev)}
                                className="md:hidden text-gray-700 p-2"
                                aria-label="Menu"
                            >
                                <i className={`ph ${mobileOpen ? 'ph-x' : 'ph-list'} text-2xl`} />
                            </button>
                        </div>
                    </div>

                    <div
                        className={`md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/60 absolute w-full shadow-lg overflow-hidden transition-all duration-300 ease-out ${
                            mobileOpen ? 'max-h-[420px] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-2 pointer-events-none'
                        }`}
                    >
                        <div className="px-4 py-5 space-y-1">
                            <Link
                                href="/"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-[11px] tracking-widest uppercase font-semibold text-gray-700 hover:text-[#1d2e24] hover:bg-gray-50 rounded transition-colors"
                            >
                                <i className="ph ph-house" /> Beranda
                            </Link>
                            <Link
                                href="/koleksi"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-[11px] tracking-widest uppercase font-semibold text-gray-700 hover:text-[#1d2e24] hover:bg-gray-50 rounded transition-colors"
                            >
                                <i className="ph ph-flower" /> Koleksi
                            </Link>
                            <a
                                href="/#tentang"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-[11px] tracking-widest uppercase font-semibold text-gray-700 hover:text-[#1d2e24] hover:bg-gray-50 rounded transition-colors"
                            >
                                <i className="ph ph-info" /> Tentang Kami
                            </a>
                            <a
                                href="/#kontak"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-[11px] tracking-widest uppercase font-semibold text-gray-700 hover:text-[#1d2e24] hover:bg-gray-50 rounded transition-colors"
                            >
                                <i className="ph ph-map-pin" /> Kontak
                            </a>
                            <Link
                                href="/cart"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-[11px] tracking-widest uppercase font-semibold text-gray-700 hover:text-[#1d2e24] hover:bg-gray-50 rounded transition-colors"
                            >
                                <i className="ph ph-shopping-bag" /> Keranjang {cartCount > 0 ? `(${cartCount})` : ''}
                            </Link>
                            <Link
                                href={user ? '/profile' : '/login'}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-[11px] tracking-widest uppercase font-semibold text-gray-700 hover:text-[#1d2e24] hover:bg-gray-50 rounded transition-colors"
                            >
                                <i className="ph ph-user" /> {user ? 'Profil Saya' : 'Masuk'}
                            </Link>
                            {settings && (
                                <div className="pt-3">
                                    <a
                                        href={waUrl(settings.whatsapp)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center gap-2 bg-[#1d2e24] text-white py-3 text-[11px] font-bold uppercase tracking-widest"
                                    >
                                        <i className="ph ph-whatsapp-logo" /> Hubungi Kami
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>

                <main key={url.split('?')[0]} className="flex-1 page-enter">{children}</main>

                {settings && (
                    <footer className="bg-[#1d2e24] text-white pt-16 pb-8 border-t-8 border-[#2a4334]">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                                <div>
                                    <p className="font-playfair text-xl uppercase tracking-wider mb-1">{appName}</p>
                                    <p className="text-[8px] tracking-[0.2em] text-gray-400 mb-5">Toko Bunga Premium</p>
                                    <p className="text-gray-400 text-xs font-light leading-relaxed mb-5">
                                        Melayani pesanan bunga untuk seluruh momen spesial Anda dengan dedikasi penuh setiap harinya.
                                    </p>
                                    <div className="flex gap-4">
                                        <a href={igUrl(settings.instagram)} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                                            <i className="ph ph-instagram-logo text-xl" />
                                        </a>
                                        <a href={waUrl(settings.whatsapp)} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                                            <i className="ph ph-whatsapp-logo text-xl" />
                                        </a>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold tracking-[0.15em] uppercase mb-6">Katalog</h4>
                                    <ul className="space-y-3 text-gray-400 text-xs">
                                        <li><Link href="/koleksi?filter=buket" className="hover:text-white transition">Buket Bunga</Link></li>
                                        <li><Link href="/koleksi?filter=fresh_flower" className="hover:text-white transition">Fresh Flower</Link></li>
                                        <li><Link href="/koleksi?filter=amplop" className="hover:text-white transition">Kartu &amp; Amplop</Link></li>
                                        <li><Link href="/koleksi" className="hover:text-white transition">Semua Koleksi</Link></li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold tracking-[0.15em] uppercase mb-6">Pembelian</h4>
                                    <ul className="space-y-3 text-gray-400 text-xs">
                                        <li><Link href="/cart" className="hover:text-white transition">Keranjang Belanja</Link></li>
                                        <li><Link href="/checkout" className="hover:text-white transition">Checkout</Link></li>
                                        <li><a href="/#kontak" className="hover:text-white transition">Kontak &amp; Lokasi</a></li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold tracking-[0.15em] uppercase mb-6">Kontak</h4>
                                    <ul className="space-y-4 text-gray-400 text-xs">
                                        <li className="flex items-center gap-3">
                                            <i className="ph ph-whatsapp-logo text-xl text-green-400" />
                                            <a href={waUrl(settings.whatsapp)} target="_blank" rel="noreferrer" className="hover:text-white">
                                                {settings.whatsapp}
                                            </a>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <i className="ph ph-map-pin text-xl mt-0.5" />
                                            <span className="leading-relaxed">{settings.address}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="mt-14 pt-8 border-t border-[#2a4334] text-center text-xs text-gray-500">
                                <p>&copy; 2026 {appName}. Seluruh hak cipta dilindungi.</p>
                            </div>
                        </div>
                    </footer>
                )}
            </div>
        </>
    );
}
