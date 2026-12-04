export function formatRupiah(amount: number): string {
    return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

export function waUrl(whatsapp: string | undefined | null, text?: string): string {
    const clean = (whatsapp ?? '').replace(/^0+/, '');
    const base = `https://wa.me/${clean}`;
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function igUrl(instagram: string | undefined | null): string {
    return `https://instagram.com/${(instagram ?? '').replace(/^@+/, '')}`;
}

export function productWaText(name: string, formattedPrice: string): string {
    return `Halo, saya tertarik dengan:\n\nNama Produk: ${name}\nHarga: ${formattedPrice}\n\nApakah masih tersedia?`;
}
