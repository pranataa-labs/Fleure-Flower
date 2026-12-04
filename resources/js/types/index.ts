export interface Setting {
    id: number;
    store_name: string;
    whatsapp: string;
    instagram: string;
    address: string | null;
    maps_embed: string | null;
}

export interface Product {
    id: number;
    name: string;
    category: 'buket' | 'fresh_flower' | 'amplop' | string;
    category_label: string;
    description: string;
    price: number;
    formatted_price: string;
    image: string;
    image_url: string;
    status: 'available' | 'sold_out' | string;
}

export interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    image_url: string;
    category: string;
    qty: number;
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number | null;
    product_name: string;
    price: number;
    quantity: number;
    subtotal: number;
}

export interface Order {
    id: number;
    order_code: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string | null;
    shipping_address: string;
    city: string;
    total_amount: number;
    formatted_total: string;
    status: 'pending' | 'paid' | 'processing' | 'shipped' | 'completed' | 'cancelled' | string;
    status_label: string;
    snap_token: string | null;
    payment_type: string | null;
    transaction_id: string | null;
    notes: string | null;
    created_at: string;
    items?: OrderItem[];
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    avatar: string | null;
    bio: string | null;
    has_google: boolean;
}

export interface SharedProps {
    name: string;
    settings: Setting | null;
    cartCount: number;
    auth: {
        user: AuthUser | null;
    };
    admin: {
        username: string | null;
        prefix: string;
    };
    flash?: {
        success?: string;
        error?: string;
    };
    status?: string | null;
    [key: string]: unknown;
}
