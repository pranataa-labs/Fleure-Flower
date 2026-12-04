import { Link, useForm, usePage } from '@inertiajs/react';
import StoreLayout from '../../layouts/StoreLayout';
import type { SharedProps } from '../../types';

export default function Login() {
    const { props } = usePage<SharedProps>();
    const appName = props.name || 'Fleure Flower';

    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post('/login');
    }

    return (
        <StoreLayout title={`Login - ${appName}`}>
            <div className="max-w-md mx-auto px-4 py-20">
                <div className="bg-white p-8 border border-gray-100 shadow-sm">
                    <h2 className="text-3xl font-playfair text-[#1d2e24] mb-2 text-center">Masuk</h2>
                    <p className="text-xs text-gray-500 text-center mb-8">Silakan masuk ke akun Anda</p>

                    {props.status && <div className="bg-green-50 text-green-700 p-3 mb-6 text-xs">{props.status}</div>}

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Email</label>
                            <input
                                type="email"
                                value={form.data.email}
                                onChange={(e) => form.setData('email', e.target.value)}
                                required
                                autoFocus
                                className={`w-full border ${
                                    form.errors.email ? 'border-red-400' : 'border-gray-300'
                                } px-4 py-3 text-sm focus:outline-none focus:border-[#1d2e24] transition`}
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
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.remember}
                                    onChange={(e) => form.setData('remember', e.target.checked)}
                                    className="mr-2 border-gray-300 text-[#1d2e24] focus:ring-[#1d2e24]"
                                />
                                <span className="text-xs text-gray-600">Ingat Saya</span>
                            </label>
                        </div>

                        <button type="submit" disabled={form.processing} className="btn-primary w-full text-center py-3">
                            {form.processing ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>

                    <div className="mt-6 flex items-center justify-between">
                        <span className="border-b w-1/5 lg:w-1/4" />
                        <span className="text-xs text-center text-gray-400 uppercase tracking-widest font-bold">Atau Masuk Dengan</span>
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
                        Belum punya akun?{' '}
                        <Link href="/register" className="font-bold text-[#1d2e24] hover:underline">
                            Daftar Sekarang
                        </Link>
                    </p>
                </div>
            </div>
        </StoreLayout>
    );
}
