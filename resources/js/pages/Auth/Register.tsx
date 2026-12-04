import { Link, useForm, usePage } from '@inertiajs/react';
import StoreLayout from '../../layouts/StoreLayout';
import type { SharedProps } from '../../types';

export default function Register() {
    const { props } = usePage<SharedProps>();
    const appName = props.name || 'Fleure Flower';

    const form = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post('/register');
    }

    return (
        <StoreLayout title={`Daftar - ${appName}`}>
            <div className="max-w-md mx-auto px-4 py-20">
                <div className="bg-white p-8 border border-gray-100 shadow-sm">
                    <h2 className="text-3xl font-playfair text-[#1d2e24] mb-2 text-center">Buat Akun</h2>
                    <p className="text-xs text-gray-500 text-center mb-8">Bergabung bersama {appName}</p>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Nama Lengkap</label>
                            <input
                                type="text"
                                value={form.data.name}
                                onChange={(e) => form.setData('name', e.target.value)}
                                required
                                autoFocus
                                className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition"
                            />
                            {form.errors.name && <p className="text-red-500 text-xs mt-1">{form.errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Email</label>
                            <input
                                type="email"
                                value={form.data.email}
                                onChange={(e) => form.setData('email', e.target.value)}
                                required
                                className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition"
                            />
                            {form.errors.email && <p className="text-red-500 text-xs mt-1">{form.errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Password</label>
                            <input
                                type="password"
                                value={form.data.password}
                                onChange={(e) => form.setData('password', e.target.value)}
                                required
                                className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition"
                            />
                            {form.errors.password && <p className="text-red-500 text-xs mt-1">{form.errors.password}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Konfirmasi Password</label>
                            <input
                                type="password"
                                value={form.data.password_confirmation}
                                onChange={(e) => form.setData('password_confirmation', e.target.value)}
                                required
                                className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition"
                            />
                        </div>

                        <button type="submit" disabled={form.processing} className="btn-primary w-full text-center py-3">
                            {form.processing ? 'Memproses...' : 'Daftar Sekarang'}
                        </button>
                    </form>

                    <div className="mt-6 flex items-center justify-between">
                        <span className="border-b w-1/5 lg:w-1/4" />
                        <span className="text-xs text-center text-gray-400 uppercase tracking-widest font-bold">Atau Daftar Dengan</span>
                        <span className="border-b w-1/5 lg:w-1/4" />
                    </div>

                    <a
                        href="/auth/google"
                        className="mt-6 w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-4 flex items-center justify-center gap-2 transition text-sm"
                    >
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                        Google
                    </a>

                    <p className="text-center text-xs text-gray-500 mt-8">
                        Sudah punya akun?{' '}
                        <Link href="/login" className="font-bold text-[#1d2e24] hover:underline">
                            Masuk
                        </Link>
                    </p>
                </div>
            </div>
        </StoreLayout>
    );
}
