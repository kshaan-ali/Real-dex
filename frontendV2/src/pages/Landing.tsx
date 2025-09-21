import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { TrendingUp, Shield, Zap, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const Landing = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Real Dex
            </h1>
            <div className="flex items-center gap-4">
              <Link to="/pairs">
                <Button variant="ghost">Browse Pairs</Button>
              </Link>
              <Link to="/trade">
                <Button>Start Trading</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Parallax Background Elements */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/3 w-32 h-32 bg-gradient-to-br from-accent/40 to-accent/20 rounded-full blur-xl animate-pulse delay-500"></div>
        </div>
        
        <div 
          className="relative max-w-4xl mx-auto text-center"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent animate-fade-in">
            Trade Without Limits
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in delay-200">
            Experience the future of decentralized trading on Monad Testnet with our cutting-edge DEX platform. 
            Secure, fast, and completely trustless.
          </p>
          <div className="flex items-center justify-center gap-6 animate-fade-in delay-300">
            <Link to="/pairs">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 hover-scale">
                Explore Markets
              </Button>
            </Link>
            <Link to="/trade">
              <Button variant="outline" size="lg" className="hover-scale">
                Start Trading
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features with Parallax */}
      <section 
        className="relative py-20 px-6 bg-card/20"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      >
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-16 animate-fade-in">Why Choose Real Dex?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-xl bg-card border border-border hover-scale transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <Shield className="h-16 w-16 mx-auto mb-6 text-primary animate-pulse" />
              <h4 className="text-xl font-semibold mb-3">Secure & Trustless</h4>
              <p className="text-muted-foreground">Your funds remain in your wallet. No intermediaries, no custody risks on Monad Testnet.</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-card border border-border hover-scale transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <Zap className="h-16 w-16 mx-auto mb-6 text-primary animate-pulse delay-200" />
              <h4 className="text-xl font-semibold mb-3">Lightning Fast</h4>
              <p className="text-muted-foreground">Real-time order matching with instant settlement powered by Monad's performance.</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-card border border-border hover-scale transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <TrendingUp className="h-16 w-16 mx-auto mb-6 text-primary animate-pulse delay-300" />
              <h4 className="text-xl font-semibold mb-3">Advanced Trading</h4>
              <p className="text-muted-foreground">Professional-grade tools with real-time charts and analytics on Monad.</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-card border border-border hover-scale transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <Users className="h-16 w-16 mx-auto mb-6 text-primary animate-pulse delay-500" />
              <h4 className="text-xl font-semibold mb-3">Community Driven</h4>
              <p className="text-muted-foreground">Governed by the community, for the community. No corporate control.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Parallax */}
      <section 
        className="relative py-32 px-6 overflow-hidden"
        style={{ transform: `translateY(${scrollY * 0.02}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Ready to Start Trading?
          </h3>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join thousands of traders who trust Real Dex on Monad Testnet for their DeFi trading needs.
          </p>
          <Link to="/trade">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 hover-scale text-lg px-8 py-4">
              Launch Trading Dashboard
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;