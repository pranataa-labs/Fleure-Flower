import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import StoreLayout from '../layouts/StoreLayout';
import { formatRupiah } from '../lib/format';
import type { Order } from '../types';

declare global {
    interface Window {
        snap?: {
            pay: (
                token: string,
                callbacks: {
                    onSuccess?: () => void;
                    onPending?: () => void;
                    onError?: () => void;
                    onClose?: () => void;
                },
            ) => void;
        };
    }
}

interface PaymentProps {
    order: Order;
    snapToken: string;
    snapUrl: string;
    clientKey: string;
}

export default function Payment({ order, snapToken, snapUrl, clientKey }: PaymentProps) {
    useEffect(() => {
        if (!snapUrl) return;
        const script = document.createElement('script');
        script.src = snapUrl;
        script.setAttribute('data-client-key', clientKey);
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        };
    }, [snapUrl, clientKey]);

    function handlePay() {
        if (!window.snap) {
            alert('Sedang memuat jendela pembayaran Midtrans, silakan coba lagi sebentar.');
            return;
        }
        window.snap.pay(snapToken, {
            onSuccess: () => router.visit(`/order/success/${order.order_code}`),
            onPending: () => router.visit(`/order/success/${order.order_code}`),
            onError: () => alert('Pembayaran gagal. Silakan coba lagi.'),
            onClose: () => {},
        });
    }

    return (
        <StoreLayout title={`Pembayaran — ${order.order_code}`}>
            <div className="max-w-2xl mx-auto px-4 py-20 text-center">
                <div className="mb-8">
                    <i className="ph-light ph-credit-card text-5xl text-[#1d2e24] block mb-4" />
                    <h1 className="text-3xl font-playfair text-[#1d2e24] mb-2">Selesaikan Pembayaran</h1>
                    <p className="text-sm text-gray-500 font-light">
                        Kode Pesanan: <strong className="text-[#1d2e24]">{order.order_code}</strong>
                    </p>
                </div>

                <div className="bg-white border border-gray-100 p-6 mb-8 text-left">
                    <h3 className="font-playfair text-lg text-[#1d2e24] mb-4">Ringkasan Pesanan</h3>
                    {(order.items ?? []).map((item) => (
                        <div key={item.id} className="flex justify-between text-sm py-2 border-b border-gray-50">
                            <span className="text-gray-600 font-light">
                                {item.product_name} × {item.quantity}
                            </span>
                            <span className="font-medium text-gray-800">{formatRupiah(item.subtotal)}</span>
                        </div>
                    ))}
                    <div className="flex justify-between mt-4 pt-2">
                        <span className="font-bold uppercase tracking-widest text-xs text-gray-700">Total</span>
                        <span className="font-playfair text-xl text-[#1d2e24] font-semibold">{order.formatted_total}</span>
                    </div>
                </div>

                <button type="button" onClick={handlePay} className="btn-primary w-full text-center text-base py-5">
                    <i className="ph ph-lock-key mr-2" /> Bayar Sekarang — {order.formatted_total}
                </button>
                <p className="text-xs text-gray-400 mt-4 font-light">
                    Pembayaran diproses dengan aman oleh Midtrans. Mendukung transfer bank, e-wallet, kartu kredit, dan QRIS.
                </p>
            </div>
        </StoreLayout>
    );
}
