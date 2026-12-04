import { Link, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Product, SharedProps } from '../../../types';

interface AdminProductFormProps {
    product?: Product;
}

export default function AdminProductForm({ product }: AdminProductFormProps) {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';
    const isEdit = Boolean(product);

    const form = useForm({
        name: product?.name ?? '',
        category: product?.category ?? 'buket',
        description: product?.description ?? '',
        price: product?.price ? String(product.price) : '',
        image: product?.image ?? '',
        status: product?.status ?? 'available',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        if (isEdit && product) {
            form.put(`/${prefix}/products/${product.id}`);
        } else {
            form.post(`/${prefix}/products`);
        }
    }

    return (
        <AdminLayout title={isEdit ? 'Edit Produk' : 'Tambah Produk'}>
            <div className="max-w-2xl rounded-xl border border-border bg-card p-6 shadow-2xs">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Nama Produk *</label>
                        <input
                            type="text"
                            required
                            value={form.data.name}
                            onChange={(e) => form.setData('name', e.target.value)}
                            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                        />
                        {form.errors.name && <p className="text-xs text-destructive mt-1">{form.errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-foreground mb-1.5">Kategori *</label>
                            <select
                                value={form.data.category}
                                onChange={(e) => form.setData('category', e.target.value)}
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                <option value="buket">Buket</option>
                                <option value="fresh_flower">Fresh Flower</option>
                                <option value="amplop">Amplop &amp; Kartu</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-foreground mb-1.5">Status *</label>
                            <select
                                value={form.data.status}
                                onChange={(e) => form.setData('status', e.target.value)}
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                <option value="available">Tersedia</option>
                                <option value="sold_out">Habis</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Harga (IDR) *</label>
                        <input
                            type="number"
                            min={0}
                            required
                            value={form.data.price}
                            onChange={(e) => form.setData('price', e.target.value)}
                            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                        />
                        {form.errors.price && <p className="text-xs text-destructive mt-1">{form.errors.price}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">URL Gambar *</label>
                        <input
                            type="text"
                            required
                            value={form.data.image}
                            onChange={(e) => form.setData('image', e.target.value)}
                            placeholder="https://images.unsplash.com/..."
                            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                        />
                        {form.errors.image && <p className="text-xs text-destructive mt-1">{form.errors.image}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Deskripsi *</label>
                        <textarea
                            rows={4}
                            required
                            value={form.data.description}
                            onChange={(e) => form.setData('description', e.target.value)}
                            className="w-full rounded-md border border-input bg-background p-3 text-sm"
                        />
                        {form.errors.description && <p className="text-xs text-destructive mt-1">{form.errors.description}</p>}
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-md bg-primary text-primary-foreground px-5 py-2 text-xs font-medium hover:opacity-90 cursor-pointer"
                        >
                            {form.processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Produk'}
                        </button>
                        <Link
                            href={`/${prefix}/products`}
                            className="rounded-md border border-border px-5 py-2 text-xs font-medium hover:bg-accent"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
