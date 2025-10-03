import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Book } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  const { state } = useCart();
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Book className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-foreground">Comic Central</span>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' 
                  : 'text-muted-foreground hover:text-blue-600 hover:bg-accent'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/products') 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' 
                  : 'text-muted-foreground hover:text-blue-600 hover:bg-accent'
              }`}
            >
              Comics
            </Link>
            <Link 
              to="/contact" 
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/contact') 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' 
                  : 'text-muted-foreground hover:text-blue-600 hover:bg-accent'
              }`}
            >
              Contact
            </Link>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Link to="/cart">
              <Button variant="outline" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {state.items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {state.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex flex-col space-y-2">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' 
                  : 'text-muted-foreground hover:text-blue-600 hover:bg-accent'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/products') 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' 
                  : 'text-muted-foreground hover:text-blue-600 hover:bg-accent'
              }`}
            >
              Comics
            </Link>
            <Link 
              to="/contact" 
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/contact') 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' 
                  : 'text-muted-foreground hover:text-blue-600 hover:bg-accent'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};