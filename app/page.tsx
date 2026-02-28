'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Mail, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const [email, setEmail] = useState('');
  const [prices, setPrices] = useState<any>(null);

  const defaultCryptoCards = [
    {
      id: 'bitcoin',
      name: 'BTC/USDT',
      icon: '₿',
      price: '89,495',
      change: '-0.59%',
      isNegative: true,
    },
    {
      id: 'ethereum',
      name: 'ETH/USDT',
      icon: 'Ξ',
      price: '2,935.62',
      change: '-2.81%',
      isNegative: true,
    },
    {
      id: 'solana',
      name: 'SOL/USDT',
      icon: '◎',
      price: '128.54',
      change: '-1.55%',
      isNegative: true,
    },
    {
      id: 'cardano',
      name: 'ADA/USDT',
      icon: '₳',
      price: '1.0001',
      change: '-0.01%',
      isNegative: true,
    },
    {
      id: 'ripple',
      name: 'XRP/USDT',
      icon: 'X',
      price: '3.45',
      change: '+2.15%',
      isNegative: false,
    },
    {
      id: 'binancecoin',
      name: 'BNB/USDT',
      icon: 'B',
      price: '600.20',
      change: '+1.12%',
      isNegative: false,
    },
  ];

  const [cryptoCards, setCryptoCards] = useState(defaultCryptoCards);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch('/api/prices');
        const data = await response.json();
        
        if (data && !data.error) {
          const updatedCards = defaultCryptoCards.map((card) => {
             const coinData = data[card.id];
             if (coinData) {
               const price = coinData.usd;
               const change = coinData.usd_24h_change;
               const isNegative = change < 0;
               
               return {
                 ...card,
                 price: price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 }),
                 change: `${change > 0 ? '+' : ''}${change.toFixed(2)}%`,
                 isNegative: isNegative
               };
             }
             return card;
          });
          setCryptoCards(updatedCards);
        }
      } catch (error) {
        console.error('Error fetching prices:', error);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen animated-gradient-bg text-white dark">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-20 items-center">
            {/* Left Side */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl font-bold leading-tight text-white mb-2">
                  Your crypto journey,
                  <span className="block">simplified.</span>
                </h1>
                <p className="text-xl text-white leading-relaxed">
                  Sign up to unlock up to <span className="text-yellow-400 font-bold">5,100 USDT</span> in Welcome Bonuses
                </p>
              </div>

              {/* Email Input and CTA */}
              <div className="flex flex-col sm:flex-row gap-4 items-stretch max-w-md">
                <input
                  type="email"
                  placeholder="Email / Mobile Number"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
                />
                <Button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-6 rounded-full whitespace-nowrap text-lg">
                  Sign Up Now
                </Button>
              </div>

              {/* Social Login */}
              <div className="flex items-center gap-6 pt-2">
                <span className="text-white font-medium">Or Use</span>
                <div className="flex items-center gap-4">
                  <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <span className="text-lg">G</span>
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <span className="text-lg">🍎</span>
                  </button>
                  <button className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center hover:bg-blue-600 transition-colors text-white">
                    <span className="text-lg">✈️</span>
                  </button>
                </div>
                <div className="flex items-center gap-2 group cursor-pointer">
                  <span className="text-white font-medium group-hover:text-yellow-300 transition-colors">Download App</span>
                  <div className="w-6 h-6 border-2 border-white/40 rounded flex items-center justify-center group-hover:border-yellow-300 transition-colors">
                    <div className="grid grid-cols-2 gap-[1px]">
                      <div className="w-1.5 h-1.5 bg-white/60"></div>
                      <div className="w-1.5 h-1.5 bg-white/60"></div>
                      <div className="w-1.5 h-1.5 bg-white/60"></div>
                      <div className="w-1.5 h-1.5 bg-white/60"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Crypto Cards Grid */}
            <div className="grid grid-cols-3 gap-4">
              {cryptoCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-black/9 border border-white/5 rounded-2xl p-4 hover:border-white/20 transition-all duration-300 backdrop-blur-md flex flex-col justify-between h-[160px]"
                >
                  <div className="mb-2">
                    <div className="text-2xl mb-3 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-yellow-500">
                      {card.icon}
                    </div>
                    <p className="text-sm font-semibold text-white/90">
                      {card.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/90 mb-1">
                      {card.price}
                    </p>
                    <p
                      className={`text-sm font-bold ${!card.isNegative ? 'text-green-500' : 'text-red-500'
                        }`}
                    >
                      {card.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Sliding Logo Bar Section */}
      <section className="animated-gradient-bg py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="logo-slider">
          <div className="logo-slider-track">
            {/* Original set of logos */}
            <div className="logo-item">
              <span className="text-2xl font-bold text-white">Octa</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-yellow-300">Exness</span>
            </div>
            <div className="logo-item">
              <span className="text-3xl font-bold text-white">OKX</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-yellow-300">BINANCE</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-white">Mexc</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-white">Bybit</span>
            </div>

            {/* Duplicate set for seamless loop */}
            <div className="logo-item">
              <span className="text-2xl font-bold text-white">Octa</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-yellow-300">Exness</span>
            </div>
            <div className="logo-item">
              <span className="text-3xl font-bold text-white">OKX</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-yellow-300">BINANCE</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-white">Mexc</span>
            </div>
            <div className="logo-item">
              <span className="text-2xl font-bold text-white">Bybit</span>
            </div>
          </div>
        </div>
      </section>

      {/* What Is InvestaX Section */}
      <section className="animated-gradient-bg py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              What Is InvestaX?
            </h2>
            <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
              InvestaX is an AI-powered platform for automated trading. With InvestaX, users can start AI trading in minutes without any coding or advanced market knowledge. InvestaX lets you invest from anywhere — on mobile or web
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - AI-Powered Automation */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 backdrop-blur-md flex flex-col items-start text-left">
              <div className="relative w-20 h-20 mb-6">
                <Image
                  src="/images/ai.png"
                  alt="AI-Powered Automation"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                AI-Powered Automation
              </h3>
              <p className="text-white/70 leading-relaxed">
                InvestaX uses intelligent AI systems to analyze the market and automatically generate trades for you. No trading experience or technical knowledge is required.
              </p>
            </div>

            {/* Card 2 - Easy Access Anywhere */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 backdrop-blur-md flex flex-col items-start text-left">
              <div className="relative w-20 h-20 mb-6">
                <Image
                  src="/images/easy.png"
                  alt="Easy Access Anywhere"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Easy Access Anywhere
              </h3>
              <p className="text-white/70 leading-relaxed">
                Invest anytime, anywhere. InvestaX is fully accessible on both mobile and web platforms for a smooth user experience wherever you are.
              </p>
            </div>

            {/* Card 3 - 24/7 Smart Trading System */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 backdrop-blur-md flex flex-col items-start text-left">
              <div className="relative w-20 h-20 mb-6">
                <Image
                  src="/images/smart.png"
                  alt="24/7 Smart Trading System"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                24/7 Smart Trading System
              </h3>
              <p className="text-white/70 leading-relaxed">
                Our AI works around the clock, monitoring the market and executing smart trading opportunities automatically for you.
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* How to Invest Section */}
      <section className="animated-gradient-bg py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              How to Invest with InvestaX?
            </h2>
            <p className="text-lg text-white/70">
              Easy, secure, intuitive
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Step 1 */}
            <div className="bg-white/10 border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 backdrop-blur-md flex flex-col items-center text-center">
              <div className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
                Step 1
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Create your account
              </h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                on InvestaX by registering with your basic details to get started.
              </p>
              <div className="relative w-full max-w-[280px] h-[500px]">
                {/* Replace src with your specific image path */}
                <Image
                  src="/images/0a6013a8b66ee28289cd0a1244abd8b98741d8d7.png" 
                  alt="Account Setup Screen"
                  fill
                  className="object-contain" 
                 /> 
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white/10 border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 backdrop-blur-md flex flex-col items-center text-center">
              <div className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
                Step 2
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                DEPOSIT FUNDS
              </h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Add funds to your account using your preferred payment method
              </p>
              <div className="relative w-full max-w-[280px] h-[500px]">
                {/* Replace src with your specific image path */}
                <Image
                  src="/images/7cbce079449eeac645cd9aa98a5e1731c2dadded.png"
                  alt="Deposit Screen"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white/10 border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 backdrop-blur-md flex flex-col items-center text-center">
              <div className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
                Step 3
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                START INVESTING
              </h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Let our AI handle your trades and start earning profits automatically
              </p>
              <div className="relative w-full max-w-[280px] h-[500px]">
                {/* Replace src with your specific image path */}
                <Image
                  src="/images/899f66a25ede6893728de35f0d8691addefb8394.png"
                  alt="Trading Dashboard"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center">
            <Button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-12 py-4 rounded-full text-lg">
              Start trading
            </Button>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
