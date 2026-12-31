import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingCart, Book, Menu, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Button, buttonVariants } from './ui/button';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Comics' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar = () => {
  const { state } = useCart();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  React.useEffect(() => setMenuOpen(false), [location.pathname]);
  const count = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const navLinks = links.map(({ to, label }) => (
    <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}
      className={({ isActive }) => 'nav-item ' + (isActive ? 'nav-item-active' : '')}>{label}</NavLink>
  ));
  return (
    <nav className="bg-background shadow-sm border-b border-border sticky top-0 z-50" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Book className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-foreground">Comic Central</span>
          </Link>
          <div className="desktop-nav">{navLinks}</div>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Link to="/cart" className={buttonVariants({ variant: 'outline', size: 'icon', className: 'relative' })}
              aria-label={`Shopping cart, ${count} items`}>
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>
            <Button className="mobile-menu-toggle" variant="ghost" size="icon" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && <div className="mobile-nav">{navLinks}</div>}
      </div>
    </nav>
  );
};
