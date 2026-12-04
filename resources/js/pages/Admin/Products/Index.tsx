import { Link, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Product, SharedProps } from '../../../types';

interface AdminProductsIndexProps {
    products: Product[];
}

export default function AdminProductsIndex({ products }: AdminProductsIndexProps) {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';

    function handleDelete(product: Product) {
        if (!window.confirm(`Hapus produk "${product.name}"?`)) return;
        router.delete(`/${prefix}/products/${product.id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Kelola Produk">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-foreground">Daftar Produk</h3>
                    <p className="text-xs text-muted-foreground">Total {products.length} produk terdaftar</p>
                </div>
                <Link
                    href={`/${prefix}/products/create`}
                    className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                    <Plus className="size-4" />
                    Tambah Produk
                </Link>
            </div>

            <div className="rounded-xl border border-border bg-card shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/40 text-xs text-muted-foreground uppercase border-b border-border">
                            <tr>
                                <th className="px-5 py-3 font-medium">Produk</th>
                                <th className="px-5 py-3 font-medium">Kategori</th>
                                <th className="px-5 py-3 font-medium">Harga</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-muted/20">
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <img src={product.image_url} alt={product.name} className="size-11 rounded-md object-cover bg-muted shrink-0" />
                                            <div className="min-w-0">
                                                <p className="font-medium text-foreground truncate">{product.name}</p>
                                                <p className="text-xs text-muted-foreground line-clamp-1 max-w-xs">{product.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 text-xs text-muted-foreground">{product.category_label}</td>
                                    <td className="px-5 py-3.5 font-medium">{product.formatted_price}</td>
                                    <td className="px-5 py-3.5">
                                        <span
                                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${
                                                product.status === 'available'
                                                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                                    : 'bg-destructive/10 text-destructive'
                                            }`}
                                        >
                                            {product.status === 'available' ? 'Tersedia' : 'Habis'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3.5 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <Link
                                                href={`/${prefix}/products/${product.id}/edit`}
                                                className="p-1.5 rounded-md border border-border hover:bg-accent text-foreground"
                                                title="Edit"
                                            >
                                                <Pencil className="size-3.5" />
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(product)}
                                                className="p-1.5 rounded-md border border-border hover:bg-destructive/10 text-destructive cursor-pointer"
                                                title="Hapus"
                                            >
                                                <Trash2 className="size-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
