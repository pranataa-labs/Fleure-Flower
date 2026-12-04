import { useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';
import type { Setting, SharedProps } from '../../types';

interface AdminSettingsProps {
    setting: Setting;
}

export default function AdminSettings({ setting }: AdminSettingsProps) {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';

    const form = useForm({
        store_name: setting.store_name,
        whatsapp: setting.whatsapp,
        instagram: setting.instagram,
        address: setting.address ?? '',
        maps_embed: setting.maps_embed ?? '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.put(`/${prefix}/settings`);
    }

    return (
        <AdminLayout title="Pengaturan Toko">
            <div className="max-w-2xl rounded-xl border border-border bg-card p-6 shadow-2xs">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Nama Toko *</label>
                        <input
                            type="text"
                            required
                            value={form.data.store_name}
                            onChange={(e) => form.setData('store_name', e.target.value)}
                            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-foreground mb-1.5">WhatsApp *</label>
                            <input
                                type="text"
                                required
                                value={form.data.whatsapp}
                                onChange={(e) => form.setData('whatsapp', e.target.value)}
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-foreground mb-1.5">Instagram *</label>
                            <input
                                type="text"
                                required
                                value={form.data.instagram}
                                onChange={(e) => form.setData('instagram', e.target.value)}
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Alamat Toko</label>
                        <textarea
                            rows={3}
                            value={form.data.address}
                            onChange={(e) => form.setData('address', e.target.value)}
                            className="w-full rounded-md border border-input bg-background p-3 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Embed Google Maps (iframe HTML)</label>
                        <textarea
                            rows={4}
                            value={form.data.maps_embed}
                            onChange={(e) => form.setData('maps_embed', e.target.value)}
                            className="w-full rounded-md border border-input bg-background p-3 text-xs font-mono"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-md bg-primary text-primary-foreground px-5 py-2 text-xs font-medium hover:opacity-90 cursor-pointer"
                    >
                        {form.processing ? 'Menyimpan...' : 'Simpan Pengaturan'}
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
}
