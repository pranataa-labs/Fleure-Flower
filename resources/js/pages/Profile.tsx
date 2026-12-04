import { router, useForm } from '@inertiajs/react';
import StoreLayout from '../layouts/StoreLayout';
import type { AuthUser, Order } from '../types';

interface ProfileProps {
    user: AuthUser;
    orders: Order[];
}

export default function Profile({ user, orders }: ProfileProps) {
    const form = useForm({
        name: user.name,
        bio: user.bio ?? '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post('/profile');
    }

    return (
        <StoreLayout title="Profil Saya">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">Akun Pelanggan</p>
                        <h1 className="text-4xl font-playfair text-[#1d2e24]">Profil Saya</h1>
                    </div>
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="btn-outline !py-2.5 !px-5 !text-[10px] inline-flex items-center gap-2"
                    >
                        <i className="ph ph-sign-out" /> Keluar
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="bg-white border border-gray-100 p-8">
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                            {user.avatar?.startsWith('http') ? (
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-14 h-14 rounded-full object-cover border border-gray-200"
                                    referrerPolicy="no-referrer"
                                />
                            ) : (
                                <div className="w-14 h-14 rounded-full bg-[#1d2e24] text-white flex items-center justify-center font-playfair text-xl">
                                    {user.name.slice(0, 1).toUpperCase()}
                                </div>
                            )}
                            <div>
                                <h2 className="font-playfair text-xl text-[#1d2e24]">{user.name}</h2>
                                <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                        </div>

                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Nama Lengkap</label>
                                <input
                                    type="text"
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    required
                                    className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24]"
                                />
                                {form.errors.name && <p className="text-red-500 text-xs mt-1">{form.errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Bio Singkat</label>
                                <textarea
                                    rows={3}
                                    maxLength={150}
                                    value={form.data.bio}
                                    onChange={(e) => form.setData('bio', e.target.value)}
                                    className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] resize-none"
                                    placeholder="Ceritakan preferensi bunga Anda..."
                                />
                            </div>
                            <button type="submit" disabled={form.processing} className="btn-primary w-full text-center">
                                {form.processing ? 'Menyimpan...' : 'Simpan Profil'}
                            </button>
                        </form>
                    </div>

                    <div className="lg:col-span-2 bg-white border border-gray-100 p-8">
                        <h3 className="font-playfair text-2xl text-[#1d2e24] mb-6">Riwayat Pesanan</h3>
                        {orders.length === 0 ? (
                            <p className="text-sm text-gray-500 font-light">Belum ada pesanan yang dibuat menggunakan email ini.</p>
                        ) : (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order.id} className="border border-gray-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <p className="font-playfair text-base font-semibold text-[#1d2e24]">{order.order_code}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">{order.shipping_address}</p>
                                        </div>
                                        <div className="text-left sm:text-right">
                                            <p className="text-sm font-bold text-[#1d2e24]">{order.formatted_total}</p>
                                            <span className="inline-block mt-1 text-[10px] uppercase tracking-widest px-2.5 py-0.5 bg-gray-100 text-gray-700 font-semibold">
                                                {order.status_label}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </StoreLayout>
    );
}
