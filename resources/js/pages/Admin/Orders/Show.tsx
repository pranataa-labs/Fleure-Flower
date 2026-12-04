import { Link, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';
import { formatRupiah } from '../../../lib/format';
import type { Order, SharedProps } from '../../../types';

interface AdminOrderShowProps {
    order: Order;
}

export default function AdminOrderShow({ order }: AdminOrderShowProps) {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';

    const form = useForm({
        status: order.status,
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.patch(`/${prefix}/orders/${order.id}/status`);
    }

    return (
        <AdminLayout title={`Pesanan ${order.order_code}`}>
            <div className="flex items-center justify-between">
                <Link href={`/${prefix}/orders`} className="text-xs font-medium text-muted-foreground hover:text-foreground">
                    ← Kembali ke Daftar Pesanan
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6 shadow-2xs space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-xs text-muted-foreground">Nama Penerima</p>
                            <p className="font-medium text-foreground">{order.customer_name}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">WhatsApp</p>
                            <p className="font-medium text-foreground">{order.customer_phone}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Email</p>
                            <p className="font-medium text-foreground">{order.customer_email || '-'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Kota</p>
                            <p className="font-medium text-foreground">{order.city}</p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-xs text-muted-foreground">Alamat Pengiriman</p>
                            <p className="font-medium text-foreground">{order.shipping_address}</p>
                        </div>
                        {order.notes && (
                            <div className="col-span-2">
                                <p className="text-xs text-muted-foreground">Catatan</p>
                                <p className="font-medium text-foreground">{order.notes}</p>
                            </div>
                        )}
                    </div>

                    <div className="border-t border-border pt-4">
                        <h4 className="text-sm font-semibold mb-3">Item Pesanan</h4>
                        <div className="space-y-2">
                            {(order.items ?? []).map((item) => (
                                <div key={item.id} className="flex justify-between text-sm py-1.5 border-b border-border/50">
                                    <span>
                                        {item.product_name} × {item.quantity}
                                    </span>
                                    <span className="font-medium">{formatRupiah(item.subtotal)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center pt-4 font-bold">
                            <span>Total</span>
                            <span>{order.formatted_total}</span>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-2xs h-fit space-y-4">
                    <h4 className="text-sm font-semibold">Ubah Status Pesanan</h4>
                    <form onSubmit={submit} className="space-y-4">
                        <select
                            value={form.data.status}
                            onChange={(e) => form.setData('status', e.target.value)}
                            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                        >
                            <option value="pending">Menunggu Pembayaran</option>
                            <option value="paid">Sudah Dibayar</option>
                            <option value="processing">Sedang Diproses</option>
                            <option value="shipped">Sedang Dikirim</option>
                            <option value="completed">Selesai</option>
                            <option value="cancelled">Dibatalkan</option>
                        </select>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="w-full rounded-md bg-primary text-primary-foreground py-2 text-xs font-medium hover:opacity-90 cursor-pointer"
                        >
                            {form.processing ? 'Menyimpan...' : 'Perbarui Status'}
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
