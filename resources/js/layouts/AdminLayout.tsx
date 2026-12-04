import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    Check,
    CheckCircle2,
    ExternalLink,
    Flower2,
    Laptop,
    LayoutDashboard,
    LogOut,
    Moon,
    Package,
    PanelLeft,
    Search,
    Settings,
    ShoppingBag,
    Store,
    Sun,
    X,
} from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import type { SharedProps } from '../types';

interface AdminLayoutProps {
    title: string;
    children: ReactNode;
}

type ThemeMode = 'light' | 'dark' | 'system';

export default function AdminLayout({ title, children }: AdminLayoutProps) {
    const { props, url } = usePage<SharedProps>();
    const prefix = props.admin?.prefix || 'fleure-portal-mgmt';
    const username = props.admin?.username || 'Administrator';

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);
    const [theme, setTheme] = useState<ThemeMode>('system');
    const [dismissedFlash, setDismissedFlash] = useState(false);

    useEffect(() => {
        const saved = (localStorage.getItem('fleure_theme') as ThemeMode) || 'system';
        setTheme(saved);
        applyTheme(saved);
    }, []);

    useEffect(() => {
        setDismissedFlash(false);
    }, [props.flash?.success, props.flash?.error]);

    function applyTheme(mode: ThemeMode) {
        localStorage.setItem('fleure_theme', mode);
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = mode === 'dark' || (mode === 'system' && systemDark);
        document.documentElement.classList.toggle('dark', isDark);
        setTheme(mode);
        setThemeMenuOpen(false);
    }

    const base = `/${prefix}`;
    const isDashboard = url === base || url === `${base}/`;
    const isProducts = url.startsWith(`${base}/products`);
    const isOrders = url.startsWith(`${base}/orders`);
    const isSettings = url.startsWith(`${base}/settings`);

    return (
        <>
            <Head title={`${title} — Fleure Flower Admin`} />
            <div className="admin-shell min-h-screen bg-background text-foreground antialiased flex flex-col md:flex-row overflow-x-hidden font-sans">
                {sidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden transition-opacity"
                    />
                )}

                <aside
                    className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 flex flex-col border-e border-sidebar-border bg-sidebar text-sidebar-foreground transform transition-transform duration-200 ease-in-out ${
                        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
                    }`}
                >
                    <div className="p-3 border-b border-sidebar-border">
                        <div className="flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50 border border-sidebar-border/50">
                            <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                                <Flower2 className="size-5" />
                            </div>
                            <div className="grid flex-1 text-start leading-tight">
                                <span className="truncate font-semibold text-sm">Fleure Flower</span>
                                <span className="truncate text-xs text-muted-foreground">Admin Store Panel</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSidebarOpen(false)}
                                className="md:hidden text-muted-foreground hover:text-foreground p-1"
                            >
                                <X className="size-4" />
                            </button>
                        </div>
                    </div>

                    <nav className="flex-1 overflow-y-auto p-3 space-y-6">
                        <div>
                            <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Toko &amp; Katalog</p>
                            <div className="space-y-1">
                                <Link
                                    href={base}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        isDashboard
                                            ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-xs'
                                            : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                                    }`}
                                >
                                    <LayoutDashboard className="size-4" />
                                    <span>Dashboard</span>
                                </Link>

                                <Link
                                    href={`${base}/products`}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        isProducts
                                            ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-xs'
                                            : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                                    }`}
                                >
                                    <Package className="size-4" />
                                    <span>Kelola Produk</span>
                                </Link>

                                <Link
                                    href={`${base}/orders`}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        isOrders
                                            ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-xs'
                                            : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                                    }`}
                                >
                                    <ShoppingBag className="size-4" />
                                    <span>Daftar Pesanan</span>
                                </Link>
                            </div>
                        </div>

                        <div>
                            <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Sistem</p>
                            <div className="space-y-1">
                                <Link
                                    href={`${base}/settings`}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        isSettings
                                            ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-xs'
                                            : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                                    }`}
                                >
                                    <Settings className="size-4" />
                                    <span>Pengaturan Toko</span>
                                </Link>

                                <a
                                    href="/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors"
                                >
                                    <span className="flex items-center gap-3">
                                        <ExternalLink className="size-4" />
                                        <span>Lihat Website</span>
                                    </span>
                                    <span className="text-[10px] px-1.5 py-0.5 rounded border border-border bg-muted text-muted-foreground">Store</span>
                                </a>
                            </div>
                        </div>
                    </nav>

                    <div className="p-3 border-t border-sidebar-border">
                        <div className="flex items-center justify-between p-2 rounded-md hover:bg-sidebar-accent transition-colors">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
                                    {username.slice(0, 2).toUpperCase()}
                                </div>
                                <div className="truncate text-start">
                                    <p className="truncate text-xs font-semibold leading-tight">{username}</p>
                                    <p className="truncate text-[10px] text-muted-foreground">Admin Store</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => router.post(`${base}/logout`)}
                                title="Keluar"
                                className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-destructive/10 transition-colors cursor-pointer"
                            >
                                <LogOut className="size-4" />
                            </button>
                        </div>
                    </div>
                </aside>

                <div className="flex-1 flex flex-col min-w-0">
                    <header className="sticky top-0 z-40 h-16 border-b border-border bg-background/80 backdrop-blur-md">
                        <div className="flex h-full items-center justify-between px-4 sm:px-6 gap-4">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setSidebarOpen(true)}
                                    className="md:hidden flex items-center justify-center size-8 rounded-md border border-border hover:bg-accent text-foreground transition-colors"
                                >
                                    <PanelLeft className="size-4" />
                                </button>
                                <div className="hidden md:block h-5 w-px bg-border" />
                                <h2 className="text-base font-semibold tracking-tight text-foreground">{title}</h2>
                            </div>

                            <div className="flex items-center gap-2 sm:gap-3">
                                <div className="relative hidden sm:flex items-center">
                                    <div className="inline-flex h-8 w-44 lg:w-56 items-center gap-2 rounded-md border border-input bg-muted/30 px-2.5 text-xs text-muted-foreground shadow-2xs">
                                        <Search className="size-3.5" />
                                        <span className="truncate">Cari data...</span>
                                        <kbd className="ms-auto inline-flex h-4 items-center gap-0.5 rounded border border-border bg-muted px-1 font-mono text-[9px] font-medium text-muted-foreground">
                                            ⌘K
                                        </kbd>
                                    </div>
                                </div>

                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setThemeMenuOpen((prev) => !prev)}
                                        className="flex size-8 items-center justify-center rounded-md border border-border bg-background hover:bg-accent text-foreground transition-colors cursor-pointer"
                                    >
                                        <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                                        <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                                    </button>

                                    {themeMenuOpen && (
                                        <div className="absolute right-0 mt-2 w-36 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md z-50 text-xs">
                                            <button
                                                type="button"
                                                onClick={() => applyTheme('light')}
                                                className="flex w-full items-center justify-between rounded-md px-2 py-1.5 hover:bg-accent hover:text-accent-foreground text-start"
                                            >
                                                <span className="flex items-center gap-2"><Sun className="size-3.5" /> Terang</span>
                                                {theme === 'light' && <Check className="size-3.5" />}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => applyTheme('dark')}
                                                className="flex w-full items-center justify-between rounded-md px-2 py-1.5 hover:bg-accent hover:text-accent-foreground text-start"
                                            >
                                                <span className="flex items-center gap-2"><Moon className="size-3.5" /> Gelap</span>
                                                {theme === 'dark' && <Check className="size-3.5" />}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => applyTheme('system')}
                                                className="flex w-full items-center justify-between rounded-md px-2 py-1.5 hover:bg-accent hover:text-accent-foreground text-start"
                                            >
                                                <span className="flex items-center gap-2"><Laptop className="size-3.5" /> Sistem</span>
                                                {theme === 'system' && <Check className="size-3.5" />}
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <a
                                    href="/"
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Buka Toko Bunga"
                                    className="hidden sm:flex size-8 items-center justify-center rounded-md border border-border bg-background hover:bg-accent text-foreground transition-colors"
                                >
                                    <Store className="size-4" />
                                </a>
                            </div>
                        </div>
                    </header>

                    {!dismissedFlash && props.flash?.success && (
                        <div className="mx-4 sm:mx-6 mt-4 p-4 rounded-xl border border-teal-200/80 bg-teal-50 dark:bg-teal-950/30 text-teal-900 dark:text-teal-200 flex items-center justify-between shadow-2xs">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="size-5 text-teal-600 dark:text-teal-400" />
                                <p className="text-sm font-medium">{props.flash.success}</p>
                            </div>
                            <button type="button" onClick={() => setDismissedFlash(true)} className="text-teal-700 dark:text-teal-400 hover:opacity-75">
                                <X className="size-4" />
                            </button>
                        </div>
                    )}

                    {!dismissedFlash && props.flash?.error && (
                        <div className="mx-4 sm:mx-6 mt-4 p-4 rounded-xl border border-destructive/20 bg-destructive/10 text-destructive flex items-center justify-between shadow-2xs">
                            <div className="flex items-center gap-3">
                                <AlertCircle className="size-5" />
                                <p className="text-sm font-medium">{props.flash.error}</p>
                            </div>
                            <button type="button" onClick={() => setDismissedFlash(true)} className="hover:opacity-75">
                                <X className="size-4" />
                            </button>
                        </div>
                    )}

                    <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">{children}</main>
                </div>
            </div>
        </>
    );
}
