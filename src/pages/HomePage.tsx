import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { comics } from '../data/comics';
import { ComicCard } from '../components/ComicCard';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Star, Truck, Shield, CreditCard } from 'lucide-react';
import { submitToStore, formError } from '../api';

export const HomePage = () => {
  const featuredComics = comics.slice(0, 4);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const subscribe = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      await submitToStore('newsletter', { email });
      setMessage('You are subscribed to Comic Central updates.');
      setEmail('');
    } catch (error) { setMessage(formError(error)); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="relative min-h-[600px] flex items-center bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1756690499755-074a5c97e4ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBzdG9yZSUyMGludGVyaW9yfGVufDF8fHx8MTc1OTQ1ODcwOHww&ixlib=rb-4.1.0&q=80&w=1080')`
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Badge className="mb-4 bg-yellow-500 text-black hover:bg-yellow-600">
              New Arrivals Weekly
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Welcome to <span className="text-yellow-400">Comic Central</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Discover the largest collection of comic books, from classic superheroes 
              to the latest indie releases. Your next adventure awaits!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-yellow-500 text-black hover:bg-yellow-600"><Link to="/products">
                  Browse Comics
                </Link></Button>
              <Button asChild size="lg" variant="outline" className="text-black border-white hover:bg-white hover:text-black"><Link to="/about">Learn More</Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Free Shipping</h3>
              <p className="text-muted-foreground">Free delivery on orders over $50</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Quality Guarantee</h3>
              <p className="text-muted-foreground">All comics are in mint condition</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Order Processing</h3>
              <p className="text-muted-foreground">Orders handled with care</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 dark:bg-yellow-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Expert Curation</h3>
              <p className="text-muted-foreground">Hand-picked by comic enthusiasts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Comics */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Featured Comics</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our handpicked selection of the most popular and critically acclaimed 
              comic books available in our store.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredComics.map(comic => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild size="lg"><Link to="/products">
                View All Comics
              </Link></Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-muted/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Stay Updated</h2>
          <p className="text-xl mb-8 text-muted-foreground">
            Get notified about new arrivals, special offers, and comic book news.
          </p>
          <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              aria-label="Newsletter email"
              required
              value={email}
              onChange={e => { setEmail(e.target.value); setMessage(''); }}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button type="submit" disabled={busy} className="bg-blue-600 text-white hover:bg-blue-700">
              Subscribe
            </Button>
          </form>
          {message && <p role="status" className="mt-4 text-muted-foreground">{message}</p>}
        </div>
      </section>
    </div>
  );
};
