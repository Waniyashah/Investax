export default function Footer() {
    return (
        <footer className="animated-gradient-bg py-16 px-4 sm:px-6 lg:px-8 relative">
            <div className="mx-auto max-w-7xl">
                {/* Footer Links Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Product Column */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Product</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    How to start
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Key features
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Partners
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Pricing
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Support
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Contact us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Reviews
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Affiliate program
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Resources Column */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Resources</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Legal</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Terms of use
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Privacy policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Service agreement
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Refund policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white/70 hover:text-white transition-colors">
                                    Disclaimer Notice
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* QR Code and Download Button - Right Side */}
                <div className="hidden lg:flex justify-end mb-12 gap-6">
                    <div className="flex flex-col items-center gap-4">
                        <div className="bg-white p-4 rounded-lg">
                            <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded flex items-center justify-center">
                                <span className="text-gray-600 text-xs text-center">QR Code</span>
                            </div>
                        </div>
                        <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                            <span className="text-lg">▶</span>
                            <span className="text-sm font-semibold">GET IT ON Google Play</span>
                        </button>
                    </div>
                </div>

                {/* Bottom Section - Logo, Copyright, and Disclaimer */}
                <div className="border-t border-white/10 pt-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <div className="text-3xl font-bold">
                                <span className="text-white">INVESTA</span>
                                <span className="text-white">X</span>
                            </div>
                        </div>

                        {/* Copyright and Disclaimer */}
                        <div className="flex-1">
                            <p className="text-white/60 text-sm leading-relaxed">
                                This website investax.com and its mobile application, also owned and operated by INVESTAX LLC. INVESTAX LLC is registered under Registered Agent on File. Registration Number 1 with an registered office located in the Registered Address. The company operates under the financial laws and regulations. The services provided through this website and mobile application are offered to us only by fully compliant AMLKYC.
                            </p>
                        </div>

                        {/* Copyright Year */}
                        <div className="text-right">
                            <p className="text-white/60 text-sm whitespace-nowrap">
                                © InvestaX, 2024
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
            </div>
        </footer>
    );
}