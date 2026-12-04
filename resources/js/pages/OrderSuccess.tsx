import { Link } from '@inertiajs/react';
import StoreLayout from '../layouts/StoreLayout';
import { formatRupiah } from '../lib/format';
import type { Order } from '../types';

interface OrderSuccessProps {
    order: Order;
}

export default function OrderSuccess({ order }: OrderSuccessProps) {
    return (
        <StoreLayout title="Pesanan Berhasil">
            <div className="max-w-2xl mx-auto px-4 py-20 text-center">
                <div className="mb-10">
                    <div className="w-20 h-20 bg-green-50 border-2 border-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
                        <i className="ph ph-check text-4xl text-green-600" />
                    </div>
                    <h1 className="text-4xl font-playfair text-[#1d2e24] mb-3">Terima Kasih!</h1>
                    <p className="text-gray-500 font-light text-sm">Pesanan Anda telah diterima. Kami akan segera memproses pesanan Anda.</p>
                </div>

                <div className="bg-white border border-gray-100 p-8 text-left mb-8">
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Kode Pesanan</p>
                            <p className="font-playfair text-lg text-[#1d2e24] font-semibold">{order.order_code}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Status</p>
                            <span
                                className={`text-xs font-bold uppercase tracking-widest px-3 py-1 ${
                                    order.status === 'paid'
                                        ? 'bg-green-50 text-green-700 border border-green-200'
                                        : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                                }`}
                            >
                                {order.status_label}
                            </span>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Nama</p>
                            <p className="text-sm font-medium text-gray-800">{order.customer_name}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Total Pembayaran</p>
                            <p className="font-playfair text-lg font-semibold text-[#1d2e24]">{order.formatted_total}</p>
                        </div>
                    </div>
                    <div className="border-t border-gray-100 pt-6">
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-4">Detail Pesanan</p>
                        {(order.items ?? []).map((item) => (
                            <div key={item.id} className="flex justify-between text-sm py-2 border-b border-gray-50">
                                <span className="text-gray-600 font-light">
                                    {item.product_name} × {item.quantity}
                                </span>
                                <span className="font-medium text-gray-800">{formatRupiah(item.subtotal)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="text-sm text-gray-500 font-light mb-6">Tim kami akan menghubungi Anda melalui WhatsApp untuk konfirmasi pengiriman.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/" className="btn-outline">
                        Kembali ke Beranda
                    </Link>
                    <Link href="/koleksi" className="btn-primary">
                        Belanja Lagi
                    </Link>
                </div>
            </div>
        </StoreLayout>
    );
}
