import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-md bg-white/5">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-24">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center">
                        <Image
                            src="/images/logo1.png"
                            alt="InvestaX Logo"
                            width={240}
                            height={80}
                            className="h-50 w-50 object-contain"
                            priority
                        />
                    </Link>

                    {/* Navigation Items */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a
                            href="#features"
                            className="text-md font-medium text-white hover:text-yellow-300 transition-colors"
                        >
                            Key Features
                        </a>
                        <a
                            href="#partners"
                            className="text-md font-medium text-white hover:text-yellow-300 transition-colors"
                        >
                            Partners
                        </a>
                        <a
                            href="#help"
                            className="text-md font-medium text-white hover:text-yellow-300 transition-colors"
                        >
                            Help
                        </a>
                        <a
                            href="#pricing"
                            className="text-md font-medium text-white hover:text-yellow-300 transition-colors"
                        >
                            Pricing
                        </a>
                        <a
                            href="#affiliate"
                            className="text-md font-medium text-white hover:text-yellow-300 transition-colors"
                        >
                            Affiliate Program
                        </a>
                    </div>

                    {/* CTA Button */}
                    <Button className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold">
                        Sign Up
                    </Button>
                </div>
            </div>
        </nav>
    );
}