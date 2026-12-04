import { useForm, usePage } from '@inertiajs/react';
import StoreLayout from '../layouts/StoreLayout';
import { formatRupiah } from '../lib/format';
import type { CartItem, SharedProps } from '../types';

interface CheckoutProps {
    items: CartItem[];
    total: number;
}

export default function Checkout({ items, total }: CheckoutProps) {
    const { props } = usePage<SharedProps>();
    const user = props.auth?.user;

    const form = useForm({
        customer_name: user?.name ?? '',
        customer_phone: '',
        customer_email: user?.email ?? '',
        city: 'Yogyakarta',
        shipping_address: '',
        notes: '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post('/checkout');
    }

    return (
        <StoreLayout title="Checkout">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-playfair text-[#1d2e24] mb-10">Checkout</h1>
                <div className="flex flex-col lg:flex-row gap-10">
                    <div className="flex-1">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="bg-white border border-gray-100 p-8">
                                <h2 className="font-playfair text-xl text-[#1d2e24] mb-6">Data Penerima</h2>
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Nama Lengkap *</label>
                                        <input
                                            type="text"
                                            value={form.data.customer_name}
                                            onChange={(e) => form.setData('customer_name', e.target.value)}
                                            required
                                            className={`w-full border ${
                                                form.errors.customer_name ? 'border-red-400' : 'border-gray-300'
                                            } px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition`}
                                        />
                                        {form.errors.customer_name && <p className="text-red-500 text-xs mt-1">{form.errors.customer_name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Nomor WhatsApp *</label>
                                        <input
                                            type="text"
                                            value={form.data.customer_phone}
                                            onChange={(e) => form.setData('customer_phone', e.target.value)}
                                            required
                                            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition"
                                        />
                                        {form.errors.customer_phone && <p className="text-red-500 text-xs mt-1">{form.errors.customer_phone}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Email (Opsional)</label>
                                        <input
                                            type="email"
                                            value={form.data.customer_email}
                                            onChange={(e) => form.setData('customer_email', e.target.value)}
                                            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Kota *</label>
                                        <input
                                            type="text"
                                            value={form.data.city}
                                            readOnly
                                            className="w-full border border-gray-300 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:border-[#1d2e24] transition text-gray-500"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600">
                                                Alamat Pengiriman Lengkap *
                                            </label>
                                            <span className="text-[9px] text-red-500 font-bold uppercase tracking-widest">
                                                <i className="ph-fill ph-warning-circle" /> Hanya area dalam Kota Jogja
                                            </span>
                                        </div>
                                        <textarea
                                            rows={3}
                                            required
                                            value={form.data.shipping_address}
                                            onChange={(e) => form.setData('shipping_address', e.target.value)}
                                            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition resize-none"
                                            placeholder="Detail alamat pengiriman di Yogyakarta..."
                                        />
                                        {form.errors.shipping_address && <p className="text-red-500 text-xs mt-1">{form.errors.shipping_address}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Catatan (Opsional)</label>
                                        <textarea
                                            rows={2}
                                            value={form.data.notes}
                                            onChange={(e) => form.setData('notes', e.target.value)}
                                            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition resize-none"
                                            placeholder="Contoh: Tolong beri ucapan Happy Birthday"
                                        />
                                    </div>
                                </div>
                            </div>
                            <button type="submit" disabled={form.processing} className="btn-primary w-full text-center">
                                <i className="ph ph-credit-card mr-2" /> {form.processing ? 'Memproses...' : 'Lanjut ke Pembayaran'}
                            </button>
                        </form>
                    </div>

                    <div className="w-full lg:w-80 shrink-0">
                        <div className="bg-white border border-gray-100 p-6 sticky top-28">
                            <h3 className="font-playfair text-xl text-[#1d2e24] mb-6">Ringkasan</h3>
                            <div className="space-y-3 text-sm mb-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-3 items-start">
                                        <img src={item.image_url} className="w-12 h-14 object-cover bg-gray-100 shrink-0" alt={item.name} />
                                        <div className="flex-1">
                                            <p className="text-xs font-medium text-gray-800 leading-snug">{item.name}</p>
                                            <p className="text-[10px] text-gray-400 mt-0.5">× {item.qty}</p>
                                        </div>
                                        <p className="text-xs font-semibold text-gray-800 shrink-0">{formatRupiah(item.price * item.qty)}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Total</span>
                                <span className="font-playfair text-xl font-semibold text-[#1d2e24]">{formatRupiah(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </StoreLayout>
    );
}
