import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Flower2, Lock, User } from 'lucide-react';
import type { SharedProps } from '../../types';

export default function AdminLogin() {
    const { props } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';

    const form = useForm({
        username: '',
        password: '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post(`/${prefix}/login`);
    }

    return (
        <>
            <Head title="Masuk — Fleure Admin" />
            <div className="admin-shell min-h-screen bg-muted/40 text-foreground flex flex-col justify-between p-4 sm:p-6 antialiased">
                <header className="flex items-center justify-between w-full max-w-5xl mx-auto">
                    <Link href="/" className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft className="size-3.5" />
                        <span>Kembali ke Website</span>
                    </Link>
                </header>

                <main className="w-full max-w-[400px] mx-auto my-auto py-8">
                    <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-6">
                        <div className="flex flex-col items-center text-center space-y-2">
                            <div className="size-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-xs">
                                <Flower2 className="size-6" />
                            </div>
                            <h1 className="text-xl font-bold tracking-tight text-foreground">Fleure Studio Admin</h1>
                            <p className="text-xs text-muted-foreground">Masukkan kredensial Anda untuk mengakses dashboard manajemen toko bunga.</p>
                        </div>

                        {(form.errors.username || form.errors.password) && (
                            <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2">
                                <AlertCircle className="size-4 shrink-0" />
                                <span>{form.errors.username || form.errors.password}</span>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-foreground">Username</label>
                                <div className="relative">
                                    <User className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        required
                                        value={form.data.username}
                                        onChange={(e) => form.setData('username', e.target.value)}
                                        className="w-full h-10 rounded-md border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                        placeholder="admin"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-foreground">Password</label>
                                <div className="relative">
                                    <Lock className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="password"
                                        required
                                        value={form.data.password}
                                        onChange={(e) => form.setData('password', e.target.value)}
                                        className="w-full h-10 rounded-md border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="w-full h-10 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                            >
                                {form.processing ? 'Memproses...' : 'Masuk ke Dashboard'}
                            </button>
                        </form>
                    </div>
                </main>

                <footer className="text-center text-xs text-muted-foreground">&copy; 2026 Fleure Flower Admin</footer>
            </div>
        </>
    );
}
