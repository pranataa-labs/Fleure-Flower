import { Link, usePage } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Order, SharedProps } from '../../../types';

interface AdminOrdersIndexProps {
    orders: Order[];
}

export default function AdminOrdersIndex({ orders }: AdminOrdersIndexProps) {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';

    return (
        <AdminLayout title="Daftar Pesanan">
            <div className="rounded-xl border border-border bg-card shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/40 text-xs text-muted-foreground uppercase border-b border-border">
                            <tr>
                                <th className="px-5 py-3 font-medium">Kode</th>
                                <th className="px-5 py-3 font-medium">Pelanggan</th>
                                <th className="px-5 py-3 font-medium">Kota</th>
                                <th className="px-5 py-3 font-medium">Total</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground text-xs">
                                        Belum ada pesanan.
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr key={order.id} className="hover:bg-muted/20">
                                        <td className="px-5 py-3.5 font-mono text-xs font-semibold">{order.order_code}</td>
                                        <td className="px-5 py-3.5">
                                            <p className="font-medium text-foreground">{order.customer_name}</p>
                                            <p className="text-xs text-muted-foreground">{order.customer_phone}</p>
                                        </td>
                                        <td className="px-5 py-3.5 text-xs text-muted-foreground">{order.city}</td>
                                        <td className="px-5 py-3.5 font-medium">{order.formatted_total}</td>
                                        <td className="px-5 py-3.5">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border border-border bg-muted">
                                                {order.status_label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <Link href={`/${prefix}/orders/${order.id}`} className="text-xs font-medium text-primary hover:underline">
                                                Lihat Detail
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
