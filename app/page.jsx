'use client';

import { useState } from 'react';

const WHATSAPP_NUMBER = '917989151466';
const WHATSAPP_LINK = 'https://wa.me/917989151466';

const SHOP_ADDRESS = 'H NO 3077 Road No 2, New MIG Rd, Vidyut Nagar, Bharat Heavy Electricals Limited, Telangana 502032';
const GOOGLE_MAPS_LINK = 'https://maps.app.goo.gl/YUQJn7iA1xkJZkDr9';

const products = {
    oils: [
        { name: 'Groundnut Oil', price: 299, unit: '1 Litre', emoji: '🥜', description: 'Cold pressed, rich in flavor' },
        { name: 'Sesame Oil', price: 349, unit: '1 Litre', emoji: '🌾', description: 'Traditional wood-pressed' },
        { name: 'Coconut Oil', price: 279, unit: '1 Litre', emoji: '🥥', description: 'Pure virgin coconut oil' }
    ],
    dryFruits: [
        { name: 'Almonds', price: 599, unit: '500g', emoji: '🌰', description: 'Premium California almonds' },
        { name: 'Cashews', price: 649, unit: '500g', emoji: '🥜', description: 'Whole W240 grade cashews' },
        { name: 'Walnuts', price: 699, unit: '500g', emoji: '🌰', description: 'Chilean halves & pieces' },
        { name: 'Pistachios', price: 749, unit: '500g', emoji: '🟢', description: 'Roasted & salted premium' }
    ],
    millets: [
        { name: 'Foxtail Millet', price: 149, unit: '1 Kg', emoji: '🌾', description: 'Rich in dietary fiber' },
        { name: 'Little Millet', price: 159, unit: '1 Kg', emoji: '🌱', description: 'Great for weight management' },
        { name: 'Kodo Millet', price: 139, unit: '1 Kg', emoji: '🌿', description: 'High in antioxidants' },
        { name: 'Barnyard Millet', price: 169, unit: '1 Kg', emoji: '🍃', description: 'Low glycemic index' }
    ]
};

const WHATSAPP_MESSAGE = encodeURIComponent([
    'Hello Pure Fresh Naturals,',
    'I want to place an order.',
    '',
    '--- Product Menu ---',
    '',
    '*Cold Pressed Oils:*',
    ...products.oils.map((p) => `• ${p.name} - ₹${p.price} / ${p.unit}`),
    '',
    '*Premium Dry Fruits:*',
    ...products.dryFruits.map((p) => `• ${p.name} - ₹${p.price} / ${p.unit}`),
    '',
    '*Healthy Millets:*',
    ...products.millets.map((p) => `• ${p.name} - ₹${p.price} / ${p.unit}`),
    '',
    '🎉 Grand Opening Offer: Flat 10% OFF (Till March 15)',
    '',
    `📍 Shop: ${SHOP_ADDRESS}`,
    `📍 Google Maps: ${GOOGLE_MAPS_LINK}`,
].join('\n'));

function WhatsAppIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

function CartIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-5.98.572M7.5 14.25h9m-9 0a3 3 0 01-5.98.572M16.5 14.25a3 3 0 005.98.572M16.5 14.25h1.125c.621 0 1.157-.437 1.213-1.054l.672-8.063A1.125 1.125 0 0018.397 4H5.256" />
        </svg>
    );
}

function ProductCard({ product, onAddToCart }) {
    return (
        <div className="product-card">
            <div className="flex items-center justify-center p-6 text-6xl bg-gradient-to-br from-green-50 to-emerald-50">
                {product.emoji}
            </div>
            <div className="flex flex-col flex-1 p-5">
                <h3 className="mb-1 text-lg font-semibold text-gray-800">{product.name}</h3>
                <p className="mb-3 text-sm text-gray-500">{product.description}</p>
                <div className="flex items-end justify-between mt-auto">
                    <div>
                        <span className="text-2xl font-bold text-brand">&#8377;{product.price}</span>
                        <span className="ml-1 text-sm text-gray-400">/ {product.unit}</span>
                    </div>
                    <button
                        onClick={() => onAddToCart(product)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white transition-all rounded-lg cursor-pointer bg-brand hover:bg-brand-dark"
                    >
                        <CartIcon />
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}

function CategorySection({ title, icon, products, onAddToCart }) {
    return (
        <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{icon}</span>
                <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <ProductCard key={product.name} product={product} onAddToCart={onAddToCart} />
                ))}
            </div>
        </div>
    );
}

function CartSidebar({ cart, onRemove, onClose, onCheckout }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discountedTotal = Math.round(total * 0.9);

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative flex flex-col w-full max-w-md bg-white shadow-2xl">
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-brand-50">
                    <h3 className="text-xl font-bold text-brand-dark">Your Cart</h3>
                    <button onClick={onClose} className="p-2 text-gray-500 transition rounded-full cursor-pointer hover:bg-gray-100">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="flex-1 p-6 overflow-y-auto">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <span className="mb-3 text-5xl">🛒</span>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {cart.map((item) => (
                                <li key={item.name} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50">
                                    <span className="text-3xl">{item.emoji}</span>
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-800">{item.name}</p>
                                        <p className="text-sm text-gray-500">
                                            &#8377;{item.price} x {item.qty}
                                        </p>
                                    </div>
                                    <p className="font-bold text-brand">&#8377;{item.price * item.qty}</p>
                                    <button
                                        onClick={() => onRemove(item.name)}
                                        className="p-1 text-red-400 transition rounded-full cursor-pointer hover:bg-red-50"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                {cart.length > 0 && (
                    <div className="p-6 border-t border-gray-100">
                        <div className="flex justify-between mb-1 text-gray-500">
                            <span>Subtotal</span>
                            <span className="line-through">&#8377;{total}</span>
                        </div>
                        <div className="flex justify-between mb-1 text-sm text-brand">
                            <span>Grand Opening Discount (10%)</span>
                            <span>-&#8377;{total - discountedTotal}</span>
                        </div>
                        <div className="flex justify-between pt-2 mb-4 text-xl font-bold border-t border-gray-100">
                            <span>Total</span>
                            <span className="text-brand-dark">&#8377;{discountedTotal}</span>
                        </div>
                        <button onClick={onCheckout} className="w-full btn-whatsapp">
                            <WhatsAppIcon />
                            Order on WhatsApp
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Page() {
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    function addToCart(product) {
        setCart((prev) => {
            const existing = prev.find((item) => item.name === product.name);
            if (existing) {
                return prev.map((item) => (item.name === product.name ? { ...item, qty: item.qty + 1 } : item));
            }
            return [...prev, { ...product, qty: 1 }];
        });
    }

    function removeFromCart(name) {
        setCart((prev) => prev.filter((item) => item.name !== name));
    }

    function checkout() {
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const discountedTotal = Math.round(total * 0.9);
        const message = encodeURIComponent(
            `Hello Pure Fresh Naturals,\nI want to place an order.\n\nMy Order:\n${cart.map((item) => `• ${item.name} (₹${item.price}/${item.unit}) x${item.qty} = ₹${item.price * item.qty}`).join('\n')}\n\nSubtotal: ₹${total}\nDiscount (10%): -₹${total - discountedTotal}\nTotal: ₹${discountedTotal}\n\n📍 Shop: ${SHOP_ADDRESS}\n📍 Maps: ${GOOGLE_MAPS_LINK}`
        );
        window.open(`${WHATSAPP_LINK}?text=${message}`, '_blank');
    }

    return (
        <div className="min-h-screen">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 py-3">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🌿</span>
                        <div>
                            <h1 className="text-lg sm:text-xl font-bold text-brand-dark leading-tight">
                                Pure Fresh Naturals
                            </h1>
                            <p className="text-xs text-gray-400 hidden sm:block">100% Natural Products</p>
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
                        <a href="#home" className="no-underline hover:text-brand transition">Home</a>
                        <a href="#products" className="no-underline hover:text-brand transition">Products</a>
                        <a href="#offers" className="no-underline hover:text-brand transition">Offers</a>
                        <a href="#contact" className="no-underline hover:text-brand transition">Contact</a>
                    </nav>
                    <button
                        onClick={() => setShowCart(true)}
                        className="relative flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white transition rounded-full cursor-pointer bg-brand hover:bg-brand-dark"
                    >
                        <CartIcon />
                        Cart
                        {cartCount > 0 && (
                            <span className="absolute flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full -top-1 -right-1 bg-accent">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <section id="home" className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-[120px] leading-none">🌿</div>
                    <div className="absolute bottom-10 right-10 text-[100px] leading-none">🥥</div>
                    <div className="absolute top-1/2 left-1/2 text-[80px] leading-none">🌾</div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-semibold rounded-full bg-brand-100 text-brand-dark">
                        <span>🌿</span> 100% Natural Products
                    </div>
                    <h1 className="mb-4 text-4xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                        Pure Fresh <span className="text-brand">Naturals</span>
                    </h1>
                    <p className="max-w-2xl mx-auto mb-4 text-lg text-gray-600 sm:text-xl">
                        Natural Oils &bull; Premium Dry Fruits &bull; Healthy Millets
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-gray-600">
                        <span className="flex items-center gap-1">🌿 Fresh &amp; Quality Guaranteed</span>
                        <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 no-underline text-gray-600 hover:text-brand transition">📍 BHEL, Telangana</a>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href="#products"
                            className="btn-primary text-base no-underline px-8 py-4 rounded-full"
                        >
                            🛍️ Shop Now
                        </a>
                        <a
                            href={`${WHATSAPP_LINK}?text=${WHATSAPP_MESSAGE}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp no-underline"
                        >
                            <WhatsAppIcon />
                            Order on WhatsApp
                        </a>
                    </div>
                </div>
            </section>

            {/* Features Strip */}
            <section className="py-8 border-b border-gray-100 bg-white">
                <div className="flex flex-wrap items-center justify-center gap-8 max-w-7xl mx-auto px-4 text-center">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">🌿</span>
                        <div className="text-left">
                            <p className="font-bold text-gray-800">100% Natural</p>
                            <p className="text-sm text-gray-500">No chemicals or preservatives</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">✅</span>
                        <div className="text-left">
                            <p className="font-bold text-gray-800">Quality Guaranteed</p>
                            <p className="text-sm text-gray-500">Premium sourced products</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">🚚</span>
                        <div className="text-left">
                            <p className="font-bold text-gray-800">Fast Delivery</p>
                            <p className="text-sm text-gray-500">Across Telangana</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">💬</span>
                        <div className="text-left">
                            <p className="font-bold text-gray-800">WhatsApp Orders</p>
                            <p className="text-sm text-gray-500">Easy & quick ordering</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section id="products" className="py-16 sm:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-12">
                        <span className="category-badge mb-3 inline-block">🛍️ Our Products</span>
                        <h2 className="section-title mx-auto text-center after:left-1/2 after:-translate-x-1/2">
                            Fresh From Nature to You
                        </h2>
                    </div>

                    <CategorySection
                        title="Cold Pressed Oils"
                        icon="🫒"
                        products={products.oils}
                        onAddToCart={addToCart}
                    />
                    <CategorySection
                        title="Premium Dry Fruits"
                        icon="🥜"
                        products={products.dryFruits}
                        onAddToCart={addToCart}
                    />
                    <CategorySection
                        title="Healthy Millets"
                        icon="🌾"
                        products={products.millets}
                        onAddToCart={addToCart}
                    />
                </div>
            </section>

            {/* Offers Section */}
            <section id="offers" className="py-16 sm:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10">
                        <span className="category-badge mb-3 inline-block">💰 Special Offers</span>
                        <h2 className="section-title mx-auto text-center after:left-1/2 after:-translate-x-1/2">
                            Grand Opening Offer
                        </h2>
                    </div>
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand-light to-emerald-400 p-1">
                        <div className="relative rounded-[calc(1.5rem-4px)] bg-gradient-to-br from-brand-dark to-brand p-8 sm:p-12 text-white text-center">
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute top-4 left-4 text-[60px]">🎉</div>
                                <div className="absolute bottom-4 right-4 text-[60px]">🎊</div>
                            </div>
                            <div className="relative">
                                <p className="mb-2 text-lg font-medium text-green-200 uppercase tracking-wider">
                                    Limited Time Offer
                                </p>
                                <h3 className="mb-4 text-5xl font-extrabold sm:text-6xl text-white">
                                    Flat 10% OFF
                                </h3>
                                <p className="mb-2 text-xl text-green-100">
                                    On all products
                                </p>
                                <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 text-sm font-bold rounded-full bg-white/20 text-white">
                                    <span>📅</span> Valid till March 15
                                </div>
                                <div className="flex justify-center">
                                    <a
                                        href={`${WHATSAPP_LINK}?text=${WHATSAPP_MESSAGE}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-whatsapp no-underline text-base"
                                    >
                                        <WhatsAppIcon />
                                        Grab This Offer Now
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-16 sm:py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
                    <span className="category-badge mb-3 inline-block">📦 Order Now</span>
                    <h2 className="section-title mx-auto text-center after:left-1/2 after:-translate-x-1/2 mb-6">
                        Ready to Order?
                    </h2>
                    <p className="max-w-xl mx-auto mb-8 text-lg text-gray-600">
                        Click the button below to place your order on WhatsApp. We will confirm and deliver your fresh natural products right to your doorstep.
                    </p>
                    <a
                        href={`${WHATSAPP_LINK}?text=${WHATSAPP_MESSAGE}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp no-underline text-lg"
                    >
                        <WhatsAppIcon />
                        Order on WhatsApp
                    </a>
                    <p className="mt-4 text-sm text-gray-400">
                        WhatsApp: +91 79891 51466
                    </p>

                    {/* Shop Location */}
                    <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-white shadow-md text-left max-w-lg mx-auto">
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                            📍 Visit Our Shop
                        </h3>
                        <p className="text-gray-600 mb-1 font-semibold">Pure Fresh Naturals</p>
                        <p className="text-gray-500 text-sm mb-4">{SHOP_ADDRESS}</p>
                        <a
                            href={GOOGLE_MAPS_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg no-underline bg-blue-600 hover:bg-blue-700 transition"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                            View on Google Maps
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-10 text-white bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid gap-8 sm:grid-cols-3">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-2xl">🌿</span>
                                <h4 className="text-lg font-bold">Pure Fresh Naturals</h4>
                            </div>
                            <p className="text-sm text-gray-400">
                                100% Natural Products - Cold Pressed Oils, Premium Dry Fruits &amp; Healthy Millets.
                            </p>
                        </div>
                        <div>
                            <h4 className="mb-3 text-lg font-bold">Quick Links</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#home" className="no-underline hover:text-white transition">Home</a></li>
                                <li><a href="#products" className="no-underline hover:text-white transition">Products</a></li>
                                <li><a href="#offers" className="no-underline hover:text-white transition">Offers</a></li>
                                <li><a href="#contact" className="no-underline hover:text-white transition">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-3 text-lg font-bold">Contact Us</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>
                                    <a
                                        href={GOOGLE_MAPS_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-start gap-2 no-underline text-gray-400 hover:text-white transition"
                                    >
                                        📍 {SHOP_ADDRESS}
                                    </a>
                                </li>
                                <li className="flex items-center gap-2">📞 +91 79891 51466</li>
                                <li>
                                    <a
                                        href={`${WHATSAPP_LINK}?text=${WHATSAPP_MESSAGE}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-green-400 no-underline hover:text-green-300 transition"
                                    >
                                        💬 WhatsApp Us
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 mt-8 text-sm text-center text-gray-500 border-t border-gray-800">
                        &copy; {new Date().getFullYear()} Pure Fresh Naturals. All rights reserved.
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Button */}
            <a
                href={`${WHATSAPP_LINK}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed z-50 flex items-center justify-center w-14 h-14 text-white rounded-full shadow-lg no-underline bottom-6 right-6 bg-[#25d366] hover:bg-[#1da851] transition-all hover:scale-110"
                title="Order on WhatsApp"
            >
                <WhatsAppIcon />
            </a>

            {/* Cart Sidebar */}
            {showCart && (
                <CartSidebar
                    cart={cart}
                    onRemove={removeFromCart}
                    onClose={() => setShowCart(false)}
                    onCheckout={checkout}
                />
            )}
        </div>
    );
}
