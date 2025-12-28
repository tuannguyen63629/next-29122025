import Link from 'next/link';

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/category/tech' },
    { label: 'Blog', href: '/' },
    { label: 'Styles', href: '/styles' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Header() {
    return (
        <header className="border-b">
            <nav className="container mx-auto flex gap-6 p-4">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="text-sm font-medium hover:underline"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </header>
    );
}
