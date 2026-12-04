import { Link, usePage } from '@inertiajs/react';
import { Banknote, Clock, Package, ShoppingBag } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { formatRupiah } from '../../lib/format';
import type { Order, SharedProps } from '../../types';

interface DashboardProps {
    stats: {
        totalProducts: number;
        totalOrders: number;
        pendingOrders: number;
        totalRevenue: number;
    };
    recentOrders: Order[];
}

export default function AdminDashboard({ stats, recentOrders }: DashboardProps) {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';

    const cards = [
        { label: 'Total Produk', value: stats.totalProducts, icon: Package, sub: 'Katalog aktif & arsip' },
        { label: 'Total Pesanan', value: stats.totalOrders, icon: ShoppingBag, sub: 'Seluruh transaksi masuk' },
        { label: 'Menunggu Bayar', value: stats.pendingOrders, icon: Clock, sub: 'Perlu tindak lanjut' },
        { label: 'Total Pendapatan', value: formatRupiah(stats.totalRevenue), icon: Banknote, sub: 'Pesanan terbayar / selesai' },
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div key={card.label} className="rounded-xl border border-border bg-card p-5 shadow-2xs">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-medium text-muted-foreground">{card.label}</span>
                                <Icon className="size-4 text-muted-foreground" />
                            </div>
                            <p className="text-2xl font-bold tracking-tight text-foreground">{card.value}</p>
                            <p className="text-[11px] text-muted-foreground mt-1">{card.sub}</p>
                        </div>
                    );
                })}
            </div>

            <div className="rounded-xl border border-border bg-card shadow-2xs overflow-hidden">
                <div className="p-5 border-b border-border flex items-center justify-between">
                    <div>
                        <h3 className="text-base font-semibold text-foreground">Pesanan Terbaru</h3>
                        <p className="text-xs text-muted-foreground">Ringkasan transaksi terakhir di toko</p>
                    </div>
                    <Link
                        href={`/${prefix}/orders`}
                        className="text-xs font-medium text-primary hover:underline"
                    >
                        Lihat Semua
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/40 text-xs text-muted-foreground uppercase border-b border-border">
                            <tr>
                                <th className="px-5 py-3 font-medium">Kode</th>
                                <th className="px-5 py-3 font-medium">Pelanggan</th>
                                <th className="px-5 py-3 font-medium">Total</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {recentOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground text-xs">
                                        Belum ada pesanan masuk.
                                    </td>
                                </tr>
                            ) : (
                                recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-muted/20">
                                        <td className="px-5 py-3.5 font-mono text-xs font-semibold">{order.order_code}</td>
                                        <td className="px-5 py-3.5">
                                            <p className="font-medium text-foreground">{order.customer_name}</p>
                                            <p className="text-xs text-muted-foreground">{order.customer_phone}</p>
                                        </td>
                                        <td className="px-5 py-3.5 font-medium">{order.formatted_total}</td>
                                        <td className="px-5 py-3.5">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border border-border bg-muted">
                                                {order.status_label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <Link
                                                href={`/${prefix}/orders/${order.id}`}
                                                className="text-xs font-medium text-primary hover:underline"
                                            >
                                                Detail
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
