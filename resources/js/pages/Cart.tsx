import { Link, router } from '@inertiajs/react';
import StoreLayout from '../layouts/StoreLayout';
import { formatRupiah } from '../lib/format';
import type { CartItem } from '../types';

interface CartProps {
    items: CartItem[];
    total: number;
}

export default function Cart({ items, total }: CartProps) {
    function updateQty(id: number, qty: number) {
        router.patch(`/cart/update/${id}`, { qty: Math.max(0, qty) }, { preserveScroll: true });
    }

    function removeItem(id: number) {
        router.delete(`/cart/remove/${id}`, { preserveScroll: true });
    }

    function clearCart() {
        router.delete('/cart/clear', { preserveScroll: true });
    }

    return (
        <StoreLayout title="Keranjang Belanja">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-playfair text-[#1d2e24] mb-2">Keranjang Belanja</h1>
                <p className="text-sm text-gray-500 font-light mb-10">{items.length} produk dalam keranjang Anda</p>

                {items.length === 0 ? (
                    <div className="text-center py-24 border border-gray-100 bg-white">
                        <i className="ph-light ph-shopping-bag text-6xl text-gray-200 block mb-4" />
                        <h2 className="font-playfair text-2xl text-[#1d2e24] mb-3">Keranjang Kosong</h2>
                        <p className="text-sm text-gray-500 font-light mb-8">Belum ada produk yang ditambahkan ke keranjang.</p>
                        <Link href="/koleksi" className="btn-primary">
                            Mulai Belanja
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-10">
                        <div className="flex-1 space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="bg-white border border-gray-100 p-5 flex gap-5 items-start">
                                    <img src={item.image_url} className="w-24 h-28 object-cover shrink-0 bg-gray-100" alt={item.name} />
                                    <div className="flex-1">
                                        <span className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">{item.category}</span>
                                        <h3 className="font-playfair text-lg text-[#1d2e24] mt-1">{item.name}</h3>
                                        <p className="text-sm font-bold text-gray-800 mt-1">{formatRupiah(item.price)}</p>
                                        <div className="flex items-center gap-3 mt-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQty(item.id, item.qty - 1)}
                                                    className="w-8 h-8 border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#1d2e24] transition text-lg font-light cursor-pointer"
                                                >
                                                    −
                                                </button>
                                                <input
                                                    type="number"
                                                    value={item.qty}
                                                    min={0}
                                                    onChange={(e) => updateQty(item.id, Number.parseInt(e.target.value || '0', 10))}
                                                    className="w-12 text-center border border-gray-200 py-1 text-sm focus:outline-none focus:border-[#1d2e24]"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => updateQty(item.id, item.qty + 1)}
                                                    className="w-8 h-8 border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#1d2e24] transition text-lg font-light cursor-pointer"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(item.id)}
                                                className="ml-2 text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 transition font-semibold cursor-pointer"
                                            >
                                                <i className="ph ph-trash mr-1" />
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-sm font-bold text-[#1d2e24] shrink-0">{formatRupiah(item.price * item.qty)}</p>
                                </div>
                            ))}

                            <div className="flex justify-end mt-2">
                                <button
                                    type="button"
                                    onClick={clearCart}
                                    className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-red-500 transition font-semibold cursor-pointer"
                                >
                                    <i className="ph ph-trash mr-1" /> Kosongkan Keranjang
                                </button>
                            </div>
                        </div>

                        <div className="w-full lg:w-80 shrink-0">
                            <div className="bg-white border border-gray-100 p-6 sticky top-28">
                                <h3 className="font-playfair text-xl text-[#1d2e24] mb-6">Ringkasan Pesanan</h3>
                                <div className="space-y-3 text-sm mb-6">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-gray-600">
                                            <span className="font-light truncate pr-3">
                                                {item.name} × {item.qty}
                                            </span>
                                            <span className="shrink-0 font-medium">{formatRupiah(item.price * item.qty)}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-6">
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Total</span>
                                    <span className="font-playfair text-xl font-semibold text-[#1d2e24]">{formatRupiah(total)}</span>
                                </div>
                                <Link href="/checkout" className="btn-primary block text-center w-full">
                                    Lanjut ke Checkout
                                </Link>
                                <Link
                                    href="/koleksi"
                                    className="text-center block mt-4 text-[10px] uppercase tracking-widest text-gray-400 hover:text-[#1d2e24] transition font-semibold"
                                >
                                    <i className="ph ph-arrow-left mr-1" /> Lanjut Belanja
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </StoreLayout>
    );
}
