import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

export const AboutPage = () => (
  <section className="checkout-layout">
    <h1 className="text-3xl font-bold">About Comic Central</h1>
    <p className="text-muted-foreground">Comic Central is a curated comic storefront for readers and collectors. Explore our collection by title, author, or publisher and find your next read.</p>
    <div className="flex gap-4">
      <Button asChild><Link to="/products">Browse comics</Link></Button>
      <Button asChild variant="outline"><Link to="/contact">Contact us</Link></Button>
    </div>
  </section>
);

export const NotFoundPage = () => (
  <section className="checkout-layout">
    <h1 className="text-3xl font-bold">Page not found</h1>
    <p className="text-muted-foreground">The page you requested could not be found.</p>
    <Button asChild><Link to="/">Return home</Link></Button>
  </section>
);
