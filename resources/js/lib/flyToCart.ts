export function flyToCart(sourceEl: HTMLElement | null, imageUrl?: string): void {
    if (typeof document === 'undefined' || !sourceEl) return;

    const desktopCart = document.getElementById('cart-icon-container');
    const mobileMenuBtn = document.getElementById('mob-btn');
    const target =
        desktopCart && desktopCart.offsetParent !== null
            ? desktopCart
            : mobileMenuBtn;

    if (!target) return;

    const startRect = sourceEl.getBoundingClientRect();
    const endRect = target.getBoundingClientRect();

    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;

    const flyer = document.createElement('div');
    flyer.style.position = 'fixed';
    flyer.style.left = `${startX - 24}px`;
    flyer.style.top = `${startY - 24}px`;
    flyer.style.width = '48px';
    flyer.style.height = '48px';
    flyer.style.borderRadius = '9999px';
    flyer.style.overflow = 'hidden';
    flyer.style.zIndex = '9999';
    flyer.style.pointerEvents = 'none';
    flyer.style.border = '2px solid #1d2e24';
    flyer.style.boxShadow = '0 10px 25px rgba(29, 46, 36, 0.28)';
    flyer.style.backgroundColor = '#1d2e24';
    flyer.style.transition =
        'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease';
    flyer.style.transform = 'translate3d(0, 0, 0) scale(1)';
    flyer.style.opacity = '1';

    if (imageUrl) {
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = '';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        flyer.appendChild(img);
    }

    document.body.appendChild(flyer);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            const dx = endX - startX;
            const dy = endY - startY;
            flyer.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.25)`;
            flyer.style.opacity = '0.2';
        });
    });

    window.setTimeout(() => {
        flyer.remove();
        const cartIcon = document.getElementById('cart-icon');
        const cartBadge = document.getElementById('cart-badge');
        if (cartIcon) {
            cartIcon.style.transition = 'transform 220ms ease';
            cartIcon.style.transform = 'scale(1.32)';
            window.setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 220);
        }
        if (cartBadge) {
            cartBadge.style.transition = 'transform 220ms ease';
            cartBadge.style.transform = 'scale(1.25)';
            window.setTimeout(() => {
                cartBadge.style.transform = 'scale(1)';
            }, 220);
        }
    }, 660);
}
