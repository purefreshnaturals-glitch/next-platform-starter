import '../styles/globals.css';

export const metadata = {
    title: 'Pure Fresh Naturals | Natural Oils, Dry Fruits & Millets',
    description:
        '100% Natural Products - Cold Pressed Oils, Premium Dry Fruits & Healthy Millets. Fresh & Quality Guaranteed. BHEL, Telangana.',
    keywords: 'natural oils, cold pressed oils, dry fruits, millets, groundnut oil, sesame oil, coconut oil, almonds, cashews, walnuts, pistachios, foxtail millet, little millet, kodo millet, barnyard millet, BHEL, Telangana',
    openGraph: {
        title: 'Pure Fresh Naturals',
        description: '100% Natural Products - Cold Pressed Oils, Premium Dry Fruits & Healthy Millets',
        type: 'website'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="antialiased bg-white text-gray-800">
                {children}
            </body>
        </html>
    );
}
